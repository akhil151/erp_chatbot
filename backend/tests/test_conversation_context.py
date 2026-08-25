import pytest
from app.ai.context_manager import ContextManager


def test_follow_up_subject_switch():
    prev_context = {
        "intent": "MARKS",
        "entities": {"exam_type": "CIA2", "subject": "Engineering Physics"}
    }
    raw_query = "What about Maths?"
    detected_intent = "MARKS"
    new_entities = {"subject": "Discrete Mathematics"}
    
    final_intent, resolved_entities, updated_context = ContextManager.merge_context_and_resolve(
        raw_query=raw_query,
        detected_intent=detected_intent,
        confidence=0.8,
        new_entities=new_entities,
        previous_context=prev_context
    )
    
    assert final_intent == "MARKS"
    assert resolved_entities["subject"] == "Discrete Mathematics"
    assert resolved_entities["exam_type"] == "CIA2"


def test_follow_up_intent_switch_attendance():
    prev_context = {
        "intent": "MARKS",
        "entities": {"exam_type": "CIA2", "subject": "Discrete Mathematics"}
    }
    raw_query = "And attendance?"
    detected_intent = "ATTENDANCE"
    new_entities = {}
    
    final_intent, resolved_entities, updated_context = ContextManager.merge_context_and_resolve(
        raw_query=raw_query,
        detected_intent=detected_intent,
        confidence=0.9,
        new_entities=new_entities,
        previous_context=prev_context
    )
    
    assert final_intent == "ATTENDANCE"
    assert resolved_entities["subject"] == "Discrete Mathematics"
    assert "exam_type" not in resolved_entities
