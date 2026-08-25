import pytest
from app.ai.entity_extractor import EntityExtractor


def test_extract_exam_types():
    assert EntityExtractor.extract_entities("What did I score in CIA 1?")["exam_type"] == "CIA1"
    assert EntityExtractor.extract_entities("Internal 2 marks")["exam_type"] == "CIA2"
    assert EntityExtractor.extract_entities("Third internal marks")["exam_type"] == "CIA3"
    assert EntityExtractor.extract_entities("Model exam results")["exam_type"] == "MODEL"
    assert EntityExtractor.extract_entities("Semester exam score")["exam_type"] == "SEMESTER"


def test_extract_subjects():
    assert EntityExtractor.extract_entities("DBMS score")["subject"] == "Database Management Systems"
    assert EntityExtractor.extract_entities("Operating systems attendance")["subject"] == "Operating Systems"
    assert EntityExtractor.extract_entities("Physics CIA 2 marks")["subject"] == "Engineering Physics"
    assert EntityExtractor.extract_entities("What about Maths?")["subject"] == "Discrete Mathematics"
    assert EntityExtractor.extract_entities("Data structures and algorithms")["subject"] == "Data Structures and Algorithms"


def test_extract_days_and_periods():
    assert EntityExtractor.extract_entities("Timetable for Monday")["day_of_week"] == "Monday"
    assert EntityExtractor.extract_entities("Schedule for Friday")["day_of_week"] == "Friday"
    assert EntityExtractor.extract_entities("Period 2 class")["period_number"] == 2


def test_extract_register_number_and_section():
    assert EntityExtractor.extract_entities("Marks for 21CS101")["register_number"] == "21CS101"
    assert EntityExtractor.extract_entities("Show students in section A")["section"] == "A"


def test_extract_fee_types():
    assert EntityExtractor.extract_entities("Show my tuition fee")["fee_type"] == "Tuition Fee"
    assert EntityExtractor.extract_entities("Hostel fee due")["fee_type"] == "Hostel Fee"
    assert EntityExtractor.extract_entities("Transport fee status")["fee_type"] == "Transport Fee"
