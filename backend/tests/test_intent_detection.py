import pytest
from app.ai.intent_classifier import IntentClassifier

classifier = IntentClassifier()


@pytest.mark.parametrize("query,expected_intent", [
    ("What did I score in Physics CIA 2?", "MARKS"),
    ("Give me my Physics marks in Internal 2.", "MARKS"),
    ("What is my Physics CIA 2 mark?", "MARKS"),
    ("How much did I score in Physics Internal Assessment 2?", "MARKS"),
    ("Physics CIA 2 marks", "MARKS"),
    ("What are my marks in DBMS?", "MARKS"),
    ("Show my CIA 1 results", "MARKS"),
    ("Show my attendance", "ATTENDANCE"),
    ("What is my attendance percentage?", "ATTENDANCE"),
    ("How many classes have I attended?", "ATTENDANCE"),
    ("What is my attendance in Physics?", "ATTENDANCE"),
    ("Show my pending fees", "FEES"),
    ("What is my fee balance?", "FEES"),
    ("Have I paid my tuition fees?", "FEES"),
    ("What's my timetable today?", "TIMETABLE"),
    ("Show my timetable for Monday", "TIMETABLE"),
    ("What classes do I have tomorrow?", "TIMETABLE"),
    ("Show my profile", "PROFILE"),
    ("What is my register number?", "PROFILE"),
    ("What subjects am I studying this semester?", "SUBJECTS"),
    ("List all subjects for semester 5", "SUBJECTS"),
    ("Hello there", "GREETING"),
    ("Good morning", "GREETING"),
])
def test_intent_classification(query: str, expected_intent: str):
    intent, conf, _ = classifier.classify(query)
    assert intent == expected_intent, f"Failed for '{query}': predicted {intent} instead of {expected_intent}"
    assert conf >= 0.40, f"Confidence too low ({conf}) for '{query}'"
