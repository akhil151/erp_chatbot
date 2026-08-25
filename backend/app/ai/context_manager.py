import logging
from typing import Dict, Any, Tuple

logger = logging.getLogger("college_erp.context_manager")

EXPLICIT_INTENT_KEYWORDS = {
    "MARKS": ["mark", "marks", "score", "scores", "grade", "grades", "cia", "exam", "scored", "internal", "assessment"],
    "ATTENDANCE": ["attendance", "attended", "classes held", "percentage", "present", "absent", "shortage"],
    "FEES": ["fee", "fees", "tuition", "hostel", "transport", "dues", "balance", "receipt", "paid"],
    "TIMETABLE": ["timetable", "schedule", "period", "routine", "class today", "class tomorrow", "monday", "tuesday", "wednesday", "thursday", "friday"],
    "PROFILE": ["profile", "details", "register number", "who am i", "contact"],
    "SUBJECTS": ["subject", "subjects", "course", "courses", "syllabus", "credits"],
    "FACULTY_CLASSES": ["assigned classes", "teaching", "roster", "my students"]
}


class ContextManager:
    """
    Manages multi-turn dialogue state, slot memory, and contextual follow-up resolution.
    Strictly prevents context from overriding authenticated user credentials.
    """

    @staticmethod
    def merge_context_and_resolve(
        raw_query: str,
        detected_intent: str,
        confidence: float,
        new_entities: Dict[str, Any],
        previous_context: Dict[str, Any]
    ) -> Tuple[str, Dict[str, Any], Dict[str, Any]]:
        """
        Merge previous conversation state with new extracted entities to resolve follow-ups.
        Returns: (final_intent, resolved_entities, updated_context)
        """
        resolved_entities = dict(previous_context.get("entities", {}))
        # Merge new entities
        resolved_entities.update(new_entities)

        clean_query = raw_query.strip().lower()
        prev_intent = previous_context.get("intent")
        final_intent = detected_intent

        # Check if query has an explicit intent keyword
        explicit_intent_found = None
        for intent_key, kws in EXPLICIT_INTENT_KEYWORDS.items():
            if any(kw in clean_query for kw in kws):
                explicit_intent_found = intent_key
                break

        # Check if this query is an elliptical follow-up
        is_elliptical = (
            clean_query.startswith("what about") or
            clean_query.startswith("how about") or
            clean_query.startswith("and ") or
            clean_query.startswith("what of") or
            clean_query.startswith("what did i get in") or
            (len(clean_query.split()) <= 4 and ("?" in clean_query or len(new_entities) > 0))
        )

        if prev_intent and (is_elliptical or not explicit_intent_found):
            if explicit_intent_found:
                # User switched intent explicitly (e.g., "And attendance?")
                final_intent = explicit_intent_found
                logger.info(f"Explicit intent switch in follow-up: {final_intent}")
            elif prev_intent:
                # Retain previous intent (e.g., "What about Maths?" keeps MARKS)
                final_intent = prev_intent
                logger.info(f"Retained previous intent for follow-up: {final_intent}")

        # Slot cleaning on intent switch
        if final_intent == "MARKS":
            if "exam_type" in new_entities:
                resolved_entities["exam_type"] = new_entities["exam_type"]
            if "subject" in new_entities:
                resolved_entities["subject"] = new_entities["subject"]

        elif final_intent == "ATTENDANCE":
            # Keep subject, discard exam_type and fees
            resolved_entities.pop("exam_type", None)
            resolved_entities.pop("fee_type", None)
            if "subject" in new_entities:
                resolved_entities["subject"] = new_entities["subject"]

        elif final_intent == "FEES":
            resolved_entities.pop("subject", None)
            resolved_entities.pop("exam_type", None)
            resolved_entities.pop("period_number", None)

        elif final_intent == "TIMETABLE":
            resolved_entities.pop("exam_type", None)
            resolved_entities.pop("fee_type", None)

        updated_context = {
            "intent": final_intent,
            "entities": resolved_entities
        }

        return final_intent, resolved_entities, updated_context
