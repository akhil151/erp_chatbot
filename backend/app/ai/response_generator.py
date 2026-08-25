import logging
from typing import Dict, Any, List, Optional, Tuple
from app.models.user import UserRole
from app.core.rbac import AuthenticatedUser

logger = logging.getLogger("college_erp.response_generator")


class ResponseFormatter:
    @staticmethod
    def format_marks_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        records = data.get("records", [])
        if not records:
            subject = entities.get("subject", "this subject")
            exam = entities.get("exam_type", "")
            exam_phrase = f" for {exam}" if exam else ""
            return f"I couldn't find any recorded marks for **{subject}**{exam_phrase} in the database."

        # Faculty view with multiple students
        if data.get("is_faculty_view"):
            lines = [f"### 📊 Marks Overview ({len(records)} records found)\n"]
            lines.append("| Reg No | Student | Subject | Exam | Score | Max | Grade |")
            lines.append("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |")
            for r in records[:15]:
                lines.append(f"| {r['student_register_number']} | {r['student_name']} | {r['subject_code']} | {r['exam_type']} | **{r['score']}** | {r['max_marks']} | {r.get('grade') or '-'} |")
            if len(records) > 15:
                lines.append(f"\n*Showing first 15 of {len(records)} records.*")
            return "\n".join(lines)

        # Single record (e.g. specific exam and subject)
        if len(records) == 1:
            r = records[0]
            grade_str = f" (Grade: **{r['grade']}**)" if r.get("grade") else ""
            remark_str = f"\n> 📝 *Faculty Remark:* {r['remarks']}" if r.get("remarks") else ""
            return (
                f"You scored **{r['score']} / {r['max_marks']}** ({r['percentage']}%) in **{r['subject_name']}** ({r['subject_code']}) for **{r['exam_type']}**{grade_str}."
                f"{remark_str}"
            )

        # Multiple marks (e.g. across subjects or all exams)
        lines = [f"### 📈 Your Examination Marks ({len(records)} assessments found)\n"]
        lines.append("| Subject | Code | Exam | Score | Max | % | Grade |")
        lines.append("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |")
        for r in records:
            lines.append(f"| {r['subject_name']} | {r['subject_code']} | {r['exam_type']} | **{r['score']}** | {r['max_marks']} | {r['percentage']}% | {r.get('grade') or '-'} |")
        
        avg = data.get("overall_average")
        if avg:
            lines.append(f"\n**Overall Average Score:** `{avg}%` across these assessments.")
        return "\n".join(lines)

    @staticmethod
    def format_attendance_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        records = data.get("records", [])
        if not records:
            subject = entities.get("subject", "this subject")
            return f"I couldn't find any attendance records for **{subject}** in the database."

        if data.get("is_faculty_view"):
            lines = [f"### 📋 Attendance Records ({len(records)} students)\n"]
            lines.append("| Reg No | Student | Subject | Attended | Total | % | Status |")
            lines.append("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |")
            for r in records[:15]:
                lines.append(f"| {r['student_register_number']} | {r['student_name']} | {r['subject_code']} | {r['attended_classes']} | {r['total_classes']} | **{r['percentage']}%** | {r['status']} |")
            return "\n".join(lines)

        # Single subject attendance
        if len(records) == 1:
            r = records[0]
            status_indicator = "✅" if r["percentage"] >= 75.0 else ("⚠️" if r["percentage"] >= 65.0 else "🚨")
            msg = (
                f"{status_indicator} Your attendance in **{r['subject_name']}** ({r['subject_code']}) is **{r['percentage']}%**.\n"
                f"- Classes Attended: **{r['attended_classes']} / {r['total_classes']}**\n"
                f"- Status: **{r['status']}**"
            )
            if r["percentage"] < 75.0:
                msg += "\n\n> ⚠️ **Attendance Alert:** Your attendance is below the mandatory 75% threshold required for examination eligibility."
            return msg

        # Overall / Multiple subjects
        overall_pct = data.get("overall_percentage", 0.0)
        eligibility = "Eligible for exams ✅" if data.get("is_eligible_for_exams") else "Attendance Shortage ⚠️"
        
        lines = [f"### 📊 Attendance Summary (`{overall_pct}%` Overall — {eligibility})\n"]
        lines.append("| Subject | Code | Attended | Held | Percentage | Status |")
        lines.append("| :--- | :--- | :--- | :--- | :--- | :--- |")
        for r in records:
            icon = "🟢" if r["percentage"] >= 75.0 else ("🟡" if r["percentage"] >= 65.0 else "🔴")
            lines.append(f"| {r['subject_name']} | {r['subject_code']} | {r['attended_classes']} | {r['total_classes']} | **{r['percentage']}%** | {icon} {r['status']} |")
        
        lines.append(f"\n**Total Classes Attended:** {data.get('total_classes_attended')} / {data.get('total_classes_held')}")
        return "\n".join(lines)

    @staticmethod
    def format_fees_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        records = data.get("records", [])
        if not records:
            fee_type = entities.get("fee_type", "fee")
            return f"No records found for **{fee_type}** in your account."

        total_due = data.get("total_due", 0.0)
        total_paid = data.get("total_paid", 0.0)
        total_balance = data.get("total_balance", 0.0)

        lines = [f"### 💳 Fee Details & Outstanding Balance\n"]
        if total_balance > 0:
            lines.append(f"> ⚠️ **Outstanding Due:** `₹{total_balance:,.2f}` pending payment.\n")
        else:
            lines.append(f"> ✅ **All Fees Cleared!** No pending dues on your account.\n")

        lines.append("| Fee Type | Term | Due Date | Amount Due | Paid | Balance | Status |")
        lines.append("| :--- | :--- | :--- | :--- | :--- | :--- | :--- |")
        for r in records:
            status_chip = f"🟢 PAID" if r["status"] == "PAID" else f"🔴 {r['status']}"
            lines.append(f"| {r['fee_type']} | {r['academic_term']} | {r['due_date']} | ₹{r['amount_due']:,.2f} | ₹{r['amount_paid']:,.2f} | **₹{r['balance_amount']:,.2f}** | {status_chip} |")

        lines.append(f"\n- **Total Billed:** ₹{total_due:,.2f}")
        lines.append(f"- **Total Paid:** ₹{total_paid:,.2f}")
        lines.append(f"- **Current Balance:** **₹{total_balance:,.2f}**")
        return "\n".join(lines)

    @staticmethod
    def format_timetable_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        records = data.get("records", [])
        day_filter = data.get("filter_day")
        if not records:
            day_msg = f" for **{day_filter}**" if day_filter else ""
            return f"No classes scheduled{day_msg}. It might be a weekend or holiday!"

        day_title = f"{day_filter}'s" if day_filter else "Weekly"
        lines = [f"### 🗓️ {day_title} Schedule ({data.get('department_info')})\n"]
        lines.append("| Period | Time | Subject | Faculty | Room |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for r in records:
            lines.append(f"| **Period {r['period_number']}** ({r['day_of_week']}) | {r['start_time']} - {r['end_time']} | **{r['subject_name']}** ({r['subject_code']}) | {r['faculty_name']} | `{r['room_number']}` |")
        return "\n".join(lines)

    @staticmethod
    def format_profile_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        role = data.get("role", "user")
        if role == "student":
            return (
                f"### 🎓 Student Profile\n\n"
                f"- **Full Name:** {data.get('full_name')}\n"
                f"- **Register Number:** `{data.get('register_number')}`\n"
                f"- **Department:** {data.get('department')}\n"
                f"- **Semester / Section:** Semester {data.get('semester')} - Section {data.get('section')}\n"
                f"- **Academic Year:** {data.get('academic_year')}\n"
                f"- **Email:** {data.get('email')}\n"
                f"- **Contact:** {data.get('contact_number') or 'Not updated'}\n"
                f"- **Address:** {data.get('address') or 'Not specified'}"
            )
        elif role == "faculty":
            return (
                f"### 👨‍🏫 Faculty Profile\n\n"
                f"- **Full Name:** {data.get('full_name')}\n"
                f"- **Employee ID:** `{data.get('employee_id')}`\n"
                f"- **Department:** {data.get('department')}\n"
                f"- **Designation:** {data.get('designation')}\n"
                f"- **Qualification:** {data.get('qualification')}\n"
                f"- **Email:** {data.get('email')}\n"
                f"- **Contact:** {data.get('contact_number') or 'Not updated'}"
            )
        else:
            return (
                f"### 🛡️ Administrator Profile\n\n"
                f"- **Full Name:** {data.get('full_name')}\n"
                f"- **Email:** {data.get('email')}\n"
                f"- **Role:** Administrator (Full ERP Privileges)"
            )

    @staticmethod
    def format_subjects_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        records = data.get("records", [])
        if not records:
            return "No subjects found matching your criteria."

        lines = [f"### 📚 Enrolled Subjects / Courses ({len(records)} courses)\n"]
        lines.append("| Code | Course Name | Department | Semester | Credits |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for r in records:
            lines.append(f"| `{r['code']}` | **{r['name']}** | {r['department']} | Sem {r['semester']} | {r['credits']} Credits |")
        return "\n".join(lines)

    @staticmethod
    def format_faculty_classes_response(data: Dict[str, Any], entities: Dict[str, Any], user: AuthenticatedUser) -> str:
        records = data.get("records", [])
        if not records:
            return "No assigned classes or teaching batches found."

        # Check if student list or classes list
        if len(records) > 0 and "register_number" in records[0]:
            lines = [f"### 👥 Student Roster ({len(records)} students enrolled)\n"]
            lines.append("| Reg No | Student Name | Department | Semester | Section | Contact |")
            lines.append("| :--- | :--- | :--- | :--- | :--- | :--- |")
            for r in records[:20]:
                lines.append(f"| `{r['register_number']}` | **{r['full_name']}** | {r['department']} | Sem {r['semester']} | Section {r['section']} | {r.get('contact_number') or '-'} |")
            return "\n".join(lines)

        lines = [f"### 🏫 Assigned Teaching Classes\n"]
        lines.append("| Course Code | Course Name | Department | Semester | Section | Enrolled Students |")
        lines.append("| :--- | :--- | :--- | :--- | :--- | :--- |")
        for r in records:
            lines.append(f"| `{r['subject_code']}` | **{r['subject_name']}** | {r['department']} | Sem {r['semester']} | Section {r['section']} | {r.get('enrolled_students_count', 0)} Students |")
        return "\n".join(lines)

    @staticmethod
    def format_greeting_response(user: AuthenticatedUser) -> str:
        role_label = user.role.value.capitalize()
        return (
            f"👋 Hello **{user.full_name}** ({role_label})! I am your AI-powered College ERP Assistant.\n\n"
            f"You can ask me about:\n"
            f"- 📈 **Marks & Grades** (e.g. *'What did I score in Physics CIA 2?'*)\n"
            f"- 📊 **Attendance** (e.g. *'What is my attendance in DBMS?'*)\n"
            f"- 💳 **Fees & Dues** (e.g. *'Show my pending fees'*)\n"
            f"- 🗓️ **Timetable & Schedule** (e.g. *'What's my timetable for today?'*)\n"
            f"- 🎓 **Profile & Subjects** (e.g. *'Show my profile'*, *'List my subjects'*)\n\n"
            f"How can I help you today?"
        )

    @staticmethod
    def format_unknown_response(user: AuthenticatedUser) -> str:
        return (
            "I'm sorry, I couldn't understand that request. Could you rephrase your question?\n\n"
            "Try asking about **Marks**, **Attendance**, **Fees**, **Timetable**, or **Enrolled Subjects**."
        )


def format_grounded_response(
    intent: str,
    data: Dict[str, Any],
    entities: Dict[str, Any],
    user: AuthenticatedUser
) -> str:
    """Entrypoint function for formatted grounded responses."""
    if intent == "MARKS":
        return ResponseFormatter.format_marks_response(data, entities, user)
    elif intent == "ATTENDANCE":
        return ResponseFormatter.format_attendance_response(data, entities, user)
    elif intent == "FEES":
        return ResponseFormatter.format_fees_response(data, entities, user)
    elif intent == "TIMETABLE":
        return ResponseFormatter.format_timetable_response(data, entities, user)
    elif intent == "PROFILE":
        return ResponseFormatter.format_profile_response(data, entities, user)
    elif intent == "SUBJECTS":
        return ResponseFormatter.format_subjects_response(data, entities, user)
    elif intent == "FACULTY_CLASSES":
        return ResponseFormatter.format_faculty_classes_response(data, entities, user)
    elif intent == "GREETING":
        return ResponseFormatter.format_greeting_response(user)
    else:
        return ResponseFormatter.format_unknown_response(user)
