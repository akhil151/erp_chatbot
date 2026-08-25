from typing import List, Dict, Any
from pydantic import BaseModel
from app.models.user import UserRole


class IntentDefinition(BaseModel):
    name: str
    description: str
    examples: List[str]
    required_entities: List[str] = []
    optional_entities: List[str] = []
    allowed_roles: List[UserRole] = [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]


INTENT_REGISTRY: Dict[str, IntentDefinition] = {
    "MARKS": IntentDefinition(
        name="MARKS",
        description="Retrieve examination marks, assessment scores, grades, and academic performance.",
        examples=[
            "What did I score in Physics CIA 2?",
            "Show my marks in Database Management Systems",
            "Give me my Physics marks in Internal 2",
            "What is my Physics CIA 2 mark?",
            "How much did I score in Physics Internal Assessment 2?",
            "What was my score in Maths CIA 1?",
            "Show all my marks for semester 5",
            "Did I pass the Operating Systems model exam?",
            "What is my semester grade in Data Structures?",
            "Show my CIA 1 results",
            "View internal exam marks",
            "Tell me my marks",
            "How did I perform in the exams?",
            "Physics CIA 2 marks",
            "What are my marks in DBMS?"
        ],
        required_entities=[],
        optional_entities=["subject", "exam_type", "semester", "register_number"],
        allowed_roles=[UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]
    ),
    "ATTENDANCE": IntentDefinition(
        name="ATTENDANCE",
        description="Retrieve class attendance percentage, total classes held, attended count, and shortage warnings.",
        examples=[
            "Show my attendance",
            "What is my attendance percentage?",
            "How many classes have I attended?",
            "Am I eligible for exams based on attendance?",
            "What is my attendance in Physics?",
            "Show my attendance in DBMS",
            "Do I have attendance shortage in any subject?",
            "What is my attendance in Mathematics?",
            "Check my overall attendance",
            "How many classes did I miss in Operating Systems?",
            "Attendance percentage for semester 5",
            "Show subject wise attendance percentage"
        ],
        required_entities=[],
        optional_entities=["subject", "semester", "register_number"],
        allowed_roles=[UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]
    ),
    "FEES": IntentDefinition(
        name="FEES",
        description="Check fee dues, paid receipts, pending balances, payment status, and due dates.",
        examples=[
            "Show my pending fees",
            "What is my fee balance?",
            "Have I paid my tuition fees?",
            "What is the due date for semester fees?",
            "Show my fee receipt details",
            "How much fee do I owe?",
            "Check my hostel fee payment status",
            "Is there any overdue fee penalty?",
            "Show all paid and pending fee transactions",
            "What are my transport fees?"
        ],
        required_entities=[],
        optional_entities=["fee_type", "status", "register_number"],
        allowed_roles=[UserRole.STUDENT, UserRole.ADMIN]
    ),
    "TIMETABLE": IntentDefinition(
        name="TIMETABLE",
        description="Retrieve daily or weekly class schedule, period timings, room numbers, and faculty details.",
        examples=[
            "What's my timetable today?",
            "Show my timetable for Monday",
            "What classes do I have tomorrow?",
            "What is the schedule for Wednesday?",
            "Which classroom is the Physics lecture in?",
            "Show my weekly timetable schedule",
            "What is my first period on Friday?",
            "When is the DBMS class scheduled?",
            "Show the complete class routine",
            "What is my schedule for today?"
        ],
        required_entities=[],
        optional_entities=["day_of_week", "period_number", "department", "semester", "section"],
        allowed_roles=[UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]
    ),
    "PROFILE": IntentDefinition(
        name="PROFILE",
        description="Retrieve student, faculty, or admin profile information, department, register number, contact.",
        examples=[
            "Show my profile",
            "What is my register number?",
            "Show my student details",
            "Which department and semester am I enrolled in?",
            "Show my personal and academic profile",
            "What is my registered contact number?",
            "Who am I logged in as?",
            "Show my faculty ID and designation"
        ],
        required_entities=[],
        optional_entities=["register_number", "employee_id"],
        allowed_roles=[UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]
    ),
    "SUBJECTS": IntentDefinition(
        name="SUBJECTS",
        description="List enrolled subjects, course codes, syllabus details, and credit points.",
        examples=[
            "What subjects am I studying this semester?",
            "List all subjects for semester 5",
            "Show my courses and credits",
            "What is the subject code for Computer Networks?",
            "Show the curriculum subjects for Computer Science",
            "How many credits is Data Structures worth?"
        ],
        required_entities=[],
        optional_entities=["department", "semester", "search_query"],
        allowed_roles=[UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]
    ),
    "FACULTY_CLASSES": IntentDefinition(
        name="FACULTY_CLASSES",
        description="For faculty members to view their assigned teaching classes, sections, and enrolled students.",
        examples=[
            "Show my assigned classes",
            "What courses am I teaching this semester?",
            "Show my teaching schedule and sections",
            "List the students in my DBMS class",
            "How many students are enrolled in my section A class?",
            "Which subjects do I teach?",
            "Show my student roster for section B"
        ],
        required_entities=[],
        optional_entities=["subject", "section", "semester"],
        allowed_roles=[UserRole.FACULTY, UserRole.ADMIN]
    ),
    "GREETING": IntentDefinition(
        name="GREETING",
        description="Respond politely to greetings and introduce the ERP chatbot capabilities.",
        examples=[
            "Hi",
            "Hello",
            "Hey there",
            "Good morning",
            "Good afternoon",
            "Greetings",
            "What can you do?",
            "Help me",
            "Who are you?"
        ],
        required_entities=[],
        optional_entities=[],
        allowed_roles=[UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN]
    )
}
