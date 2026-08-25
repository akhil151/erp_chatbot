from app.schemas.auth import (
    LoginRequest,
    TokenResponse,
    StudentProfileSchema,
    FacultyProfileSchema,
    UserProfileResponse,
)
from app.schemas.erp import (
    SubjectSchema,
    MarkSchema,
    AttendanceSchema,
    FeeSchema,
    TimetableSlotSchema,
    FacultyClassSchema,
)
from app.schemas.chat import (
    ChatMessageRequest,
    ChatMessageResponse,
    IntentDebugInfo,
    ChatHistoryItem,
    ChatSessionSchema,
)

__all__ = [
    "LoginRequest",
    "TokenResponse",
    "StudentProfileSchema",
    "FacultyProfileSchema",
    "UserProfileResponse",
    "SubjectSchema",
    "MarkSchema",
    "AttendanceSchema",
    "FeeSchema",
    "TimetableSlotSchema",
    "FacultyClassSchema",
    "ChatMessageRequest",
    "ChatMessageResponse",
    "IntentDebugInfo",
    "ChatHistoryItem",
    "ChatSessionSchema",
]
