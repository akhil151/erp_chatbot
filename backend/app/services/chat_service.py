import time
import logging
from datetime import datetime
from typing import Dict, Any, List, Optional
from sqlalchemy.orm import Session

from app.models.user import UserRole
from app.models.chat import ChatSession, ChatMessage
from app.core.rbac import AuthenticatedUser
from app.core.logging import log_audit_event
from app.core.exceptions import UnauthorizedAccessException, ResourceNotFoundException, ERPException
from app.ai.intent_classifier import IntentClassifier
from app.ai.entity_extractor import EntityExtractor
from app.ai.context_manager import ContextManager
from app.ai.response_generator import format_grounded_response
from app.ai.intents_definition import INTENT_REGISTRY

from app.services.marks_service import MarksService
from app.services.attendance_service import AttendanceService
from app.services.fees_service import FeesService
from app.services.timetable_service import TimetableService
from app.services.profile_service import ProfileService
from app.services.subjects_service import SubjectsService
from app.services.faculty_service import FacultyService

logger = logging.getLogger("college_erp.chat_service")


class ChatService:
    def __init__(self, classifier: IntentClassifier = None):
        self.classifier = classifier or IntentClassifier()

    def process_message(
        self,
        db: Session,
        current_user: AuthenticatedUser,
        raw_message: str,
        session_id: Optional[int] = None,
        reset_context: bool = False
    ) -> Dict[str, Any]:
        """
        Full conversational ERP processing pipeline with multi-turn context, RBAC, and deterministic query execution.
        """
        start_time = time.time()

        # 1. Retrieve or create chat session
        chat_session = None
        if session_id:
            chat_session = db.query(ChatSession).filter(
                ChatSession.id == session_id,
                ChatSession.user_id == current_user.user_id
            ).first()

        if not chat_session:
            # Generate a title from the first 5 words of message
            title_words = raw_message.strip().split()[:5]
            title = " ".join(title_words) if title_words else "New Conversation"
            chat_session = ChatSession(
                user_id=current_user.user_id,
                title=title,
                context_state={}
            )
            db.add(chat_session)
            db.commit()
            db.refresh(chat_session)

        # Retrieve previous context slots
        previous_context = {} if reset_context else (chat_session.context_state or {})

        # 2. Intent Detection
        detected_intent, confidence, all_scores = self.classifier.classify(raw_message)

        # 3. Entity Extraction
        extracted_entities = EntityExtractor.extract_entities(raw_message)

        # 4. Context Resolution (Follow-ups & slot filling)
        final_intent, resolved_entities, updated_context = ContextManager.merge_context_and_resolve(
            raw_query=raw_message,
            detected_intent=detected_intent,
            confidence=confidence,
            new_entities=extracted_entities,
            previous_context=previous_context
        )

        # 5. Authorization & Role Validation
        intent_def = INTENT_REGISTRY.get(final_intent)
        authorized = True
        service_called = None
        data: Dict[str, Any] = {}
        error_msg: Optional[str] = None

        if intent_def and current_user.role not in intent_def.allowed_roles:
            authorized = False
            response_text = f"⛔ Access Denied: Users with role '{current_user.role.value}' are not permitted to access '{final_intent}' information."
            log_audit_event(
                db=db,
                action="UNAUTHORIZED_ROLE_ACCESS",
                resource=final_intent,
                status="DENIED",
                user_id=current_user.user_id,
                details={"intent": final_intent, "required_roles": [r.value for r in intent_def.allowed_roles]}
            )
        else:
            # 6. Execute Deterministic ERP Query Service
            try:
                if final_intent == "MARKS":
                    service_called = "MarksService.get_marks"
                    data = MarksService.get_marks(
                        db=db,
                        current_user=current_user,
                        subject_code=resolved_entities.get("subject"),
                        exam_type=resolved_entities.get("exam_type"),
                        target_register_number=resolved_entities.get("register_number"),
                        semester=resolved_entities.get("semester")
                    )
                    response_text = format_grounded_response("MARKS", data, resolved_entities, current_user)

                elif final_intent == "ATTENDANCE":
                    service_called = "AttendanceService.get_attendance"
                    data = AttendanceService.get_attendance(
                        db=db,
                        current_user=current_user,
                        subject_code=resolved_entities.get("subject"),
                        target_register_number=resolved_entities.get("register_number"),
                        semester=resolved_entities.get("semester")
                    )
                    response_text = format_grounded_response("ATTENDANCE", data, resolved_entities, current_user)

                elif final_intent == "FEES":
                    service_called = "FeesService.get_fees"
                    data = FeesService.get_fees(
                        db=db,
                        current_user=current_user,
                        fee_type=resolved_entities.get("fee_type"),
                        status=resolved_entities.get("status"),
                        target_register_number=resolved_entities.get("register_number")
                    )
                    response_text = format_grounded_response("FEES", data, resolved_entities, current_user)

                elif final_intent == "TIMETABLE":
                    service_called = "TimetableService.get_timetable"
                    data = TimetableService.get_timetable(
                        db=db,
                        current_user=current_user,
                        day_of_week=resolved_entities.get("day_of_week"),
                        period_number=resolved_entities.get("period_number"),
                        section=resolved_entities.get("section"),
                        semester=resolved_entities.get("semester")
                    )
                    response_text = format_grounded_response("TIMETABLE", data, resolved_entities, current_user)

                elif final_intent == "PROFILE":
                    service_called = "ProfileService.get_profile"
                    data = ProfileService.get_profile(
                        db=db,
                        current_user=current_user,
                        target_register_number=resolved_entities.get("register_number"),
                        target_employee_id=resolved_entities.get("employee_id")
                    )
                    response_text = format_grounded_response("PROFILE", data, resolved_entities, current_user)

                elif final_intent == "SUBJECTS":
                    service_called = "SubjectsService.get_subjects"
                    data = SubjectsService.get_subjects(
                        db=db,
                        current_user=current_user,
                        semester=resolved_entities.get("semester")
                    )
                    response_text = format_grounded_response("SUBJECTS", data, resolved_entities, current_user)

                elif final_intent == "FACULTY_CLASSES":
                    service_called = "FacultyService.get_faculty_classes"
                    if "section" in resolved_entities or "subject" in resolved_entities:
                        data = FacultyService.get_students_for_faculty(
                            db=db,
                            current_user=current_user,
                            section=resolved_entities.get("section"),
                            semester=resolved_entities.get("semester")
                        )
                    else:
                        data = FacultyService.get_faculty_classes(
                            db=db,
                            current_user=current_user,
                            semester=resolved_entities.get("semester")
                        )
                    response_text = format_grounded_response("FACULTY_CLASSES", data, resolved_entities, current_user)

                elif final_intent == "GREETING":
                    response_text = format_grounded_response("GREETING", {}, resolved_entities, current_user)

                else:
                    response_text = format_grounded_response("UNKNOWN", {}, resolved_entities, current_user)

                log_audit_event(
                    db=db,
                    action="CHAT_QUERY",
                    resource=final_intent,
                    status="SUCCESS",
                    user_id=current_user.user_id,
                    details={"intent": final_intent, "entities": resolved_entities}
                )

            except UnauthorizedAccessException as e:
                authorized = False
                response_text = f"⛔ **Unauthorized Access:** {e.message}"
                log_audit_event(
                    db=db,
                    action="UNAUTHORIZED_RESOURCE_QUERY",
                    resource=final_intent,
                    status="DENIED",
                    user_id=current_user.user_id,
                    details={"error": e.message, "entities": resolved_entities}
                )
            except ResourceNotFoundException as e:
                response_text = f"🔍 **Information Notice:** {e.message}"
            except Exception as e:
                logger.exception(f"Unexpected error executing service for intent {final_intent}: {e}")
                response_text = "I encountered an error retrieving that information from the ERP database. Please try again later."
                log_audit_event(
                    db=db,
                    action="QUERY_ERROR",
                    resource=final_intent,
                    status="ERROR",
                    user_id=current_user.user_id,
                    details={"error": str(e)}
                )

        latency_ms = round((time.time() - start_time) * 1000, 2)

        # 7. Update Session context memory in DB
        chat_session.context_state = updated_context
        chat_session.updated_at = datetime.utcnow()

        # 8. Record Chat Messages in DB
        user_msg = ChatMessage(
            session_id=chat_session.id,
            sender="user",
            content=raw_message,
            intent=detected_intent,
            confidence=confidence,
            entities=extracted_entities,
            created_at=datetime.utcnow()
        )
        assistant_msg = ChatMessage(
            session_id=chat_session.id,
            sender="assistant",
            content=response_text,
            intent=final_intent,
            confidence=confidence,
            entities=resolved_entities,
            service_called=service_called,
            was_authorized=authorized,
            structured_data=data,
            latency_ms=latency_ms,
            created_at=datetime.utcnow()
        )
        db.add(user_msg)
        db.add(assistant_msg)
        db.commit()
        db.refresh(assistant_msg)

        # 9. Compute Suggested Follow-up Questions tailored to role & current topic
        followups = self._generate_suggested_followups(final_intent, resolved_entities, current_user)

        return {
            "session_id": chat_session.id,
            "message_id": assistant_msg.id,
            "response": response_text,
            "intent": final_intent,
            "confidence": confidence,
            "entities": resolved_entities,
            "authorized": authorized,
            "data": data,
            "suggested_followups": followups,
            "debug": {
                "detected_intent": detected_intent,
                "confidence": confidence,
                "extracted_entities": extracted_entities,
                "context_slots_used": resolved_entities,
                "service_called": service_called,
                "was_authorized": authorized,
                "latency_ms": latency_ms
            },
            "created_at": assistant_msg.created_at
        }

    def _generate_suggested_followups(
        self,
        current_intent: str,
        entities: Dict[str, Any],
        user: AuthenticatedUser
    ) -> List[str]:
        """Generate smart context-aware follow-up chips."""
        if user.role == UserRole.STUDENT:
            if current_intent == "MARKS":
                subject = entities.get("subject", "Physics")
                return [
                    f"What is my attendance in {subject}?",
                    "What did I score in CIA 1?",
                    "Show all my examination marks",
                    "What's my timetable today?"
                ]
            elif current_intent == "ATTENDANCE":
                return [
                    "Am I eligible for final exams?",
                    "What did I score in Physics CIA 2?",
                    "Show my pending fees",
                    "What classes do I have tomorrow?"
                ]
            elif current_intent == "FEES":
                return [
                    "Show my attendance",
                    "What are my marks in DBMS?",
                    "Show my weekly schedule",
                    "Show my profile"
                ]
            elif current_intent == "TIMETABLE":
                return [
                    "What's my timetable tomorrow?",
                    "Show my attendance",
                    "What did I score in DBMS CIA 2?",
                    "List all my subjects"
                ]
            else:
                return [
                    "What did I score in Physics CIA 2?",
                    "Show my attendance percentage",
                    "What's my timetable today?",
                    "Show my pending fees"
                ]
        elif user.role == UserRole.FACULTY:
            return [
                "Show my assigned classes",
                "Show my timetable for today",
                "List students in my DBMS class",
                "Show my profile"
            ]
        else:  # Admin
            return [
                "Show my profile",
                "List all subjects for semester 5",
                "Show timetable for CSE Semester 5",
                "Help"
            ]
