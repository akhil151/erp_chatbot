import re
from datetime import datetime, timedelta
from typing import Dict, Any, Optional, List


# Known subject synonyms and catalog mapping
SUBJECT_SYNONYMS = {
    "dbms": "Database Management Systems",
    "database": "Database Management Systems",
    "databases": "Database Management Systems",
    "database management system": "Database Management Systems",
    "database management systems": "Database Management Systems",
    "cs301": "Database Management Systems",
    
    "os": "Operating Systems",
    "operating system": "Operating Systems",
    "operating systems": "Operating Systems",
    "cs302": "Operating Systems",
    
    "physics": "Engineering Physics",
    "engg physics": "Engineering Physics",
    "engineering physics": "Engineering Physics",
    "ph101": "Engineering Physics",
    
    "maths": "Discrete Mathematics",
    "math": "Discrete Mathematics",
    "mathematics": "Discrete Mathematics",
    "discrete maths": "Discrete Mathematics",
    "discrete mathematics": "Discrete Mathematics",
    "ma301": "Discrete Mathematics",
    
    "dsa": "Data Structures and Algorithms",
    "data structures": "Data Structures and Algorithms",
    "data structure": "Data Structures and Algorithms",
    "data structures and algorithms": "Data Structures and Algorithms",
    "cs201": "Data Structures and Algorithms",
    
    "cn": "Computer Networks",
    "networks": "Computer Networks",
    "computer networks": "Computer Networks",
    "computer network": "Computer Networks",
    "cs401": "Computer Networks",
    
    "ai": "Artificial Intelligence",
    "artificial intelligence": "Artificial Intelligence",
    "cs501": "Artificial Intelligence",
    
    "python": "Python Programming",
    "python programming": "Python Programming",
    "cs102": "Python Programming",
}

# Exam type normalization
EXAM_PATTERNS = [
    (r"\b(?:cia\s*1|internal\s*(?:assessment\s*)?1|first\s*internal|1st\s*internal)\b", "CIA1"),
    (r"\b(?:cia\s*2|internal\s*(?:assessment\s*)?2|second\s*internal|2nd\s*internal)\b", "CIA2"),
    (r"\b(?:cia\s*3|internal\s*(?:assessment\s*)?3|third\s*internal|3rd\s*internal)\b", "CIA3"),
    (r"\b(?:model\s*(?:exam)?|pre-?sem(?:ester)?)\b", "MODEL"),
    (r"\b(?:semester\s*(?:exam)?|sem\s*exam|final\s*exam|end\s*sem(?:ester)?|university\s*exam)\b", "SEMESTER"),
]

# Days of week
DAYS_MAP = {
    "monday": "Monday",
    "mon": "Monday",
    "tuesday": "Tuesday",
    "tue": "Tuesday",
    "wednesday": "Wednesday",
    "wed": "Wednesday",
    "thursday": "Thursday",
    "thu": "Thursday",
    "friday": "Friday",
    "fri": "Friday",
    "saturday": "Saturday",
    "sat": "Saturday",
    "sunday": "Sunday",
    "sun": "Sunday",
}

FEE_TYPES = {
    "tuition": "Tuition Fee",
    "hostel": "Hostel Fee",
    "transport": "Transport Fee",
    "bus": "Transport Fee",
    "exam": "Examination Fee",
    "examination": "Examination Fee",
    "library": "Library Fee"
}


class EntityExtractor:
    @staticmethod
    def extract_entities(text: str) -> Dict[str, Any]:
        """
        Extract and normalize ERP entities from user text query.
        Returns a dictionary of normalized extracted entities.
        """
        entities: Dict[str, Any] = {}
        clean_text = text.lower().strip()

        # 1. Extract Exam Type
        for pattern, normalized_exam in EXAM_PATTERNS:
            if re.search(pattern, clean_text, re.IGNORECASE):
                entities["exam_type"] = normalized_exam
                break

        # 2. Extract Subject
        # Sort synonyms by length descending so multi-word matches take precedence
        sorted_synonyms = sorted(SUBJECT_SYNONYMS.keys(), key=len, reverse=True)
        for syn in sorted_synonyms:
            # Word boundary search for short strings, substring for longer
            if len(syn) <= 3:
                pattern = rf"\b{re.escape(syn)}\b"
                if re.search(pattern, clean_text):
                    entities["subject"] = SUBJECT_SYNONYMS[syn]
                    entities["subject_raw"] = syn
                    break
            else:
                if syn in clean_text:
                    entities["subject"] = SUBJECT_SYNONYMS[syn]
                    entities["subject_raw"] = syn
                    break

        # 3. Extract Semester (e.g. "sem 5", "semester 3", "3rd sem")
        sem_match = re.search(r"\b(?:sem(?:ester)?\s*([1-8])|([1-8])(?:st|nd|rd|th)?\s*sem(?:ester)?)\b", clean_text)
        if sem_match:
            sem_val = sem_match.group(1) or sem_match.group(2)
            entities["semester"] = int(sem_val)

        # 4. Extract Day of Week & Relative Days
        if "today" in clean_text:
            today_name = datetime.utcnow().strftime("%A")
            entities["day_of_week"] = today_name
        elif "tomorrow" in clean_text:
            tomorrow_name = (datetime.utcnow() + timedelta(days=1)).strftime("%A")
            entities["day_of_week"] = tomorrow_name
        else:
            for day_key, normalized_day in DAYS_MAP.items():
                if re.search(rf"\b{day_key}\b", clean_text):
                    entities["day_of_week"] = normalized_day
                    break

        # 5. Extract Period Number
        period_match = re.search(r"\b(?:period\s*([1-8])|([1-8])(?:st|nd|rd|th)?\s*period|([1-8])(?:st|nd|rd|th)?\s*hour)\b", clean_text)
        if period_match:
            p_val = period_match.group(1) or period_match.group(2) or period_match.group(3)
            entities["period_number"] = int(p_val)

        # 6. Extract Section (e.g., "section A", "sec B", "A section")
        sec_match = re.search(r"\b(?:sec(?:tion)?\s*([a-c])|([a-c])\s*sec(?:tion)?)\b", clean_text)
        if sec_match:
            sec_val = sec_match.group(1) or sec_match.group(2)
            entities["section"] = sec_val.upper()

        # 7. Extract Register Number (e.g., "21CS101", "STU001", "REG123")
        reg_match = re.search(r"\b([0-9]{2}[A-Za-z]{2,4}[0-9]{2,4}|STU[0-9]{3,5}|FAC[0-9]{3,5})\b", text)
        if reg_match:
            matched_id = reg_match.group(1).upper()
            if matched_id.startswith("FAC"):
                entities["employee_id"] = matched_id
            else:
                entities["register_number"] = matched_id

        # 8. Extract Fee Type
        for fee_key, norm_fee in FEE_TYPES.items():
            if fee_key in clean_text:
                entities["fee_type"] = norm_fee
                break

        # 9. Extract Status (paid, pending, overdue)
        if "pending" in clean_text or "due" in clean_text:
            entities["status"] = "PENDING"
        elif "paid" in clean_text:
            entities["status"] = "PAID"
        elif "overdue" in clean_text:
            entities["status"] = "OVERDUE"

        return entities
