import logging
import numpy as np
from typing import Tuple, Dict, Any, List
from app.ai.intents_definition import INTENT_REGISTRY, IntentDefinition
from app.ai.embedding_service import EmbeddingService
from app.config import settings

logger = logging.getLogger("college_erp.intent_classifier")


class IntentClassifier:
    def __init__(self, embedding_service: EmbeddingService = None):
        self.embedder = embedding_service or EmbeddingService()
        self._intent_example_embeddings: Dict[str, np.ndarray] = {}
        self._initialize_intent_vectors()

    def _initialize_intent_vectors(self):
        """Pre-compute embeddings for all intent training examples."""
        logger.info("Pre-computing intent exemplar embeddings...")
        for intent_name, definition in INTENT_REGISTRY.items():
            embeddings = self.embedder.encode(definition.examples)
            self._intent_example_embeddings[intent_name] = embeddings
        logger.info(f"Initialized {len(self._intent_example_embeddings)} intent vector spaces.")

    def classify(self, query: str) -> Tuple[str, float, Dict[str, float]]:
        """
        Classify user query into an ERP intent using hybrid semantic similarity and domain boosting.
        Returns: (best_intent, confidence_score, all_intent_scores)
        """
        clean_query = query.strip().lower()
        if not clean_query:
            return "UNKNOWN", 0.0, {}

        # 1. Quick greetings/help check
        if clean_query in ["hi", "hello", "hey", "good morning", "good evening", "good afternoon", "greetings", "help", "who are you"]:
            return "GREETING", 0.98, {"GREETING": 0.98}

        # 2. Semantic Similarity across all intent exemplars
        query_vec = self.embedder.encode(clean_query)
        scores: Dict[str, float] = {}

        for intent_name, example_vecs in self._intent_example_embeddings.items():
            # Compute cosine similarities against all examples of this intent
            sims = np.dot(example_vecs, query_vec)
            # Take a weighted blend of top-1 match and top-3 mean
            top_sims = np.sort(sims)[-3:]
            max_sim = float(top_sims[-1])
            avg_top_sim = float(np.mean(top_sims))
            score = 0.70 * max_sim + 0.30 * avg_top_sim
            scores[intent_name] = max(0.0, min(1.0, score))

        # 3. Domain Keyword Boosts (to prevent edge confusion in short queries)
        # Marks triggers
        if any(w in clean_query for w in ["mark", "marks", "score", "scores", "grade", "grades", "cia", "cia1", "cia2", "cia3", "internal", "exam", "scored", "scored in"]):
            scores["MARKS"] = min(1.0, scores.get("MARKS", 0.0) + 0.25)

        # Attendance triggers
        if any(w in clean_query for w in ["attendance", "attended", "classes held", "classes attended", "percentage", "present", "absent", "shortage"]):
            scores["ATTENDANCE"] = min(1.0, scores.get("ATTENDANCE", 0.0) + 0.25)

        # Fees triggers
        if any(w in clean_query for w in ["fee", "fees", "tuition", "hostel fee", "transport fee", "dues", "balance amount", "receipt", "paid", "penalty"]):
            scores["FEES"] = min(1.0, scores.get("FEES", 0.0) + 0.25)

        # Timetable triggers
        if any(w in clean_query for w in ["timetable", "time table", "schedule", "period", "routine", "class today", "class tomorrow", "monday", "tuesday", "wednesday", "thursday", "friday"]):
            scores["TIMETABLE"] = min(1.0, scores.get("TIMETABLE", 0.0) + 0.25)

        # Profile triggers
        if any(w in clean_query for w in ["profile", "register number", "reg no", "register no", "student details", "my details", "who am i", "my department"]):
            scores["PROFILE"] = min(1.0, scores.get("PROFILE", 0.0) + 0.25)

        # Subjects triggers
        if any(w in clean_query for w in ["subject", "subjects", "course", "courses", "syllabus", "credits", "subject code", "curriculum"]):
            # Avoid stealing from marks if query says 'marks in subjects'
            if not any(w in clean_query for w in ["mark", "marks", "score", "attendance"]):
                scores["SUBJECTS"] = min(1.0, scores.get("SUBJECTS", 0.0) + 0.25)

        # Faculty classes triggers
        if any(w in clean_query for w in ["assigned classes", "teaching", "classes i teach", "my students", "students in my", "roster", "my class"]):
            scores["FACULTY_CLASSES"] = min(1.0, scores.get("FACULTY_CLASSES", 0.0) + 0.30)

        # Sort intents by score
        sorted_intents = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        best_intent, best_score = sorted_intents[0]

        # Apply confidence threshold
        if best_score < settings.INTENT_CONFIDENCE_THRESHOLD:
            logger.info(f"Query '{query}' scored below threshold ({best_score:.2f} < {settings.INTENT_CONFIDENCE_THRESHOLD}). Best was {best_intent}.")
            return "UNKNOWN", best_score, scores

        return best_intent, round(best_score, 4), scores
