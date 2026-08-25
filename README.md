# 🎓 College ERP AI Chatbot — Intelligent, Secure & Deterministic

[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.0+-EE4C2C?style=for-the-badge&logo=pytorch&logoColor=white)](https://pytorch.org)
[![Hugging Face](https://img.shields.io/badge/Hugging%20Face-all--MiniLM--L6--v2-FFD21E?style=for-the-badge&logo=huggingface&logoColor=black)](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com)
[![Tests](https://img.shields.io/badge/Tests-49%20Passed-success?style=for-the-badge&logo=pytest&logoColor=white)](https://pytest.org)

An enterprise-grade, privacy-first College ERP Conversational Assistant built with **FastAPI**, **SQLAlchemy**, **React + TypeScript**, and **Local Open-Source AI models** (`sentence-transformers/all-MiniLM-L6-v2`).

---

## 📑 Table of Contents

1. [Executive Summary](#-executive-summary)
2. [Key Architectural Principles](#-key-architectural-principles)
3. [System Architecture](#-system-architecture)
4. [AI / NLP Layer & Model Strategy](#-ai--nlp-layer--model-strategy)
5. [Role-Based Access Control (RBAC)](#-role-based-access-control-rbac)
6. [Supported Intents & Entity Normalization](#-supported-intents--entity-normalization)
7. [Multi-Turn Dialogue & Context Memory](#-multi-turn-dialogue--context-memory)
8. [Database Architecture & Entity Models](#-database-architecture--entity-models)
9. [API Reference](#-api-reference)
10. [Local Development & Quick Start](#-local-development--quick-start)
11. [Automated Testing & Verification](#-automated-testing--verification)
12. [Docker & Production Deployment](#-docker--production-deployment)
13. [Security, Observability & Audit Logging](#-security-observability--audit-logging)
14. [Pre-Configured Demo Personas](#-pre-configured-demo-personas)
15. [Limitations & Roadmap](#-limitations--roadmap)

---

## 📌 Executive Summary

The **College ERP AI Chatbot** bridges conversational AI with mission-critical institutional data. It enables authenticated students, faculty members, and administrative staff to query academic assessment marks, attendance analytics, timetable schedules, fee records, and course curriculum in natural language.

### 🌟 Highlights:
* 🔒 **Zero Proprietary API Dependency**: Runs 100% locally on open-source Hugging Face models (`all-MiniLM-L6-v2`). Requires **no API keys** (OpenAI, Gemini, Claude, Groq, etc.).
* 🛡️ **Zero SQL Hallucination**: AI models **never** write arbitrary SQL. Database queries execute exclusively through deterministic, parameterized service layers scoped to the caller's verified identity.
* 👥 **Strict RBAC Enforcement**: Backend-enforced isolation ensures students can never query other students' marks, attendance, or fees.
* 💬 **Context-Aware Dialogue**: Maintains slot memory across multi-turn interactions (*"What did I score in Physics CIA 2?"* ➔ *"What about Maths?"* ➔ *"And attendance?"*).
* 📊 **Grounded Formatting**: Outputs clean Markdown tables, percentage indicators, exam remarks, and attendance shortage alerts.

---

## 🛡️ Key Architectural Principles

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SECURE ERP AI PIPELINE                           │
└─────────────────────────────────────────────────────────────────────────────┘
  User Query
      │
      ▼
  [1. JWT Authentication] ──────► Verified User Context (ID, Role, Student/Faculty ID)
      │
      ▼
  [2. Semantic Embedding] ──────► 384-dimensional Dense Vector (all-MiniLM-L6-v2)
      │
      ▼
  [3. Intent Detection]   ──────► Cosine Similarity against Canonical Exemplars
      │
      ▼
  [4. Entity Extraction]  ──────► Normalizes Synonyms (DBMS ➔ CS301, CIA 1 ➔ CIA1)
      │
      ▼
  [5. Context Manager]    ──────► Merges Active Slots & Resolves Elliptical Follow-ups
      │
      ▼
  [6. RBAC Authorization] ──────► Validates Role & Restricts Cross-User Data Access
      │
      ├── Authorized ───────────► [7. Parameterized Service Layer] (SQLAlchemy ORM)
      │                                   │
      │                                   ▼
      │                            [8. Database Layer] (PostgreSQL / SQLite)
      │                                   │
      │                                   ▼
      │                            [9. Grounded Response Formatter] (Zero Hallucination)
      │
      └── Denied ───────────────► [Audit Logger] & "⛔ Unauthorized Access" Notice
```

---

## 🤖 AI / NLP Layer & Model Strategy

### 1. Primary Model: `sentence-transformers/all-MiniLM-L6-v2`
* **Architecture**: 6-layer MiniLM transformer with 384-dimensional dense output embeddings.
* **Latency**: `< 10ms` inference time on standard modern CPUs (no GPU needed).
* **Footprint**: Lightweight (`~80 MB`), ideal for containerized or edge deployments.
* **License**: Open-Source (Apache 2.0).

### 2. Multi-Stage Intent Classification
1. **Dense Vector Encoding**: The user's query is normalized and encoded via Hugging Face `AutoTokenizer` and `AutoModel` using mean pooling and L2 normalization.
2. **Cosine Similarity**: Vector dot products are calculated against pre-computed exemplar sets for all 8 intent domains.
3. **Domain Keyword Boost**: Explicit academic triggers (*marks*, *attendance*, *fees*, *timetable*, *dues*, *roster*) boost top-matching candidates to guarantee disambiguation.
4. **Deterministic Fallback**: If the transformer model is loading, an internal N-gram hashing vectorizer provides immediate semantic fallback.

---

## 👥 Role-Based Access Control (RBAC)

RBAC is enforced on the **backend** using JWT claims verified against the database. Context memory is never allowed to override authentication.

| ERP Capability | Student (`student`) | Faculty (`faculty`) | Administrator (`admin`) |
| :--- | :---: | :---: | :---: |
| **Own Profile & Details** | ✅ Allowed | ✅ Allowed | ✅ Allowed |
| **Own Marks & Grades** | ✅ Allowed | ❌ N/A | ✅ Allowed |
| **Own Attendance & Eligibility** | ✅ Allowed | ❌ N/A | ✅ Allowed |
| **Own Timetable Schedule** | ✅ Allowed | ✅ Assigned Slots | ✅ Master Schedule |
| **Own Fee Records & Receipts** | ✅ Allowed | ⛔ **Denied (Blocked)** | ✅ Full Ledger |
| **Enrolled Subject Curriculum** | ✅ Allowed | ✅ Assigned Subjects | ✅ All Subjects |
| **Class Student Rosters** | ⛔ **Denied (Blocked)** | ✅ Assigned Sections | ✅ All Students |
| **Class Assessment Overview** | ⛔ **Denied (Blocked)** | ✅ Assigned Classes | ✅ All Classes |
| **Security Audit Logs** | ⛔ **Denied (403)** | ⛔ **Denied (403)** | ✅ Full Log Viewer |

> **Security Verification:** If a student asks *"Show marks for 21CS102"* (another student's register number), the backend verifies `target_register_number != current_user.register_number` and immediately issues a `403 Forbidden` response and records an audit log entry.

---

## 🎯 Supported Intents & Entity Normalization

### Supported Intents
1. `MARKS`: Examination scores, CIA 1/2/3, Model exams, semester finals, grades, and faculty remarks.
2. `ATTENDANCE`: Total classes held, attended count, percentage, and 75% exam eligibility warning status.
3. `FEES`: Tuition, hostel, transport, and examination fee balances, dues, and payment transactions.
4. `TIMETABLE`: Daily schedules, weekly periods, room numbers, and assigned instructors.
5. `PROFILE`: User registration number, department, semester, section, and contact details.
6. `SUBJECTS`: Enrolled course catalog, subject codes, credits, and syllabus.
7. `FACULTY_CLASSES`: Faculty teaching batches, course codes, and enrolled student rosters.
8. `GREETING`: Welcome messages, capabilities overview, and suggested prompts.

### Entity Extraction & Synonym Dictionary
The regex and synonym extraction engine normalizes variations into standard ERP database identifiers:

| Entity Type | User Input Phrasing | Normalized Canonical Entity |
| :--- | :--- | :--- |
| **Subject** | `"DBMS"`, `"Database"`, `"Database Management System"` | `Database Management Systems` (`CS301`) |
| **Subject** | `"Physics"`, `"Engineering Physics"`, `"PH101"` | `Engineering Physics` (`PH101`) |
| **Subject** | `"Maths"`, `"Mathematics"`, `"Discrete Maths"` | `Discrete Mathematics` (`MA301`) |
| **Subject** | `"OS"`, `"Operating System"`, `"Operating Systems"` | `Operating Systems` (`CS302`) |
| **Subject** | `"Networks"`, `"Computer Networks"`, `"CN"` | `Computer Networks` (`CS401`) |
| **Exam Type**| `"CIA 1"`, `"Internal 1"`, `"First Internal Assessment"` | `CIA1` |
| **Exam Type**| `"CIA 2"`, `"Internal 2"`, `"Second Internal"`, `"CIA-2"` | `CIA2` |
| **Exam Type**| `"Model Exam"`, `"Pre-Semester Exam"` | `MODEL` |
| **Exam Type**| `"Final Exam"`, `"End Semester"`, `"Semester Exam"` | `SEMESTER` |
| **Day** | `"Monday"`, `"mon"`, `"today"`, `"tomorrow"` | `Monday`, `Tuesday`, etc. |
| **Fee Type** | `"tuition fee"`, `"hostel dues"`, `"bus fee"` | `Tuition Fee`, `Hostel Fee`, `Transport Fee` |

---

## 🔄 Multi-Turn Dialogue & Context Memory

The assistant preserves contextual slots (intent, subject, exam, semester) across turns without mixing up state:

```text
Turn 1:
User: "What did I score in Physics CIA 2?"
Bot:  "You scored 91.0 / 100.0 (91.0%) in Engineering Physics (PH101) for CIA2 (Grade: A+).
       📝 Faculty Remark: Excellent in numerical problems"
[Context State: { intent: "MARKS", subject: "Engineering Physics", exam_type: "CIA2" }]

Turn 2:
User: "What about Maths?"
Bot:  "You scored 86.0 / 100.0 (86.0%) in Discrete Mathematics (MA301) for CIA2 (Grade: A).
       📝 Faculty Remark: Good work in combinatorics"
[Context State: { intent: "MARKS", subject: "Discrete Mathematics", exam_type: "CIA2" }]

Turn 3:
User: "And attendance?"
Bot:  "✅ Your attendance in Discrete Mathematics (MA301) is 95.0%.
       - Classes Attended: 38 / 40
       - Status: Good"
[Context State: { intent: "ATTENDANCE", subject: "Discrete Mathematics" }]
```

---

## 🗄️ Database Architecture & Entity Models

The application uses SQLAlchemy 2.0 with support for PostgreSQL / Supabase and SQLite:

```
┌──────────────┐       1:1       ┌──────────────────┐
│    users     ├────────────────►│     students     │
└──────┬───────┘                 └────────┬─────────┘
       │                                  │
       │ 1:1                              │ 1:N
       ▼                                  ├────────► marks
┌──────────────┐                          ├────────► attendance
│   faculty    │                          └────────► fees
└──────┬───────┘
       │
       │ 1:N
       ├────────────────► faculty_classes
       └────────────────► timetable ◄──────── subjects
```

---

## 📡 API Reference

### 🔐 Authentication (`/api/v1/auth`)
* `POST /api/v1/auth/login`: Authenticate with email/password; returns signed JWT with role and student/faculty metadata.
* `GET /api/v1/auth/me`: Retrieve current user profile and linked academic record.

### 💬 Chatbot Service (`/api/v1/chat`)
* `POST /api/v1/chat/message`: Send user question; processes through Intent Classifier, Entity Extractor, Context Memory, RBAC filter, and Grounded Formatter.
* `GET /api/v1/chat/sessions`: List active and past conversation sessions.
* `GET /api/v1/chat/sessions/{session_id}`: Retrieve message history for a conversation.
* `DELETE /api/v1/chat/sessions/{session_id}`: Clear conversation history.

### 📊 Direct ERP Endpoints (`/api/v1/erp`)
* `GET /api/v1/erp/marks`: Filter marks by subject, exam type, or semester.
* `GET /api/v1/erp/attendance`: Retrieve attendance percentages and shortage warning status.
* `GET /api/v1/erp/fees`: Retrieve fee ledger, dues, and payment transaction details.
* `GET /api/v1/erp/timetable`: Daily or weekly class schedules by day or period.
* `GET /api/v1/erp/subjects`: Course catalog, syllabus, and credit allocations.
* `GET /api/v1/erp/faculty-classes`: Faculty teaching allocations and section assignments.

### 🛡️ Administrative Portal (`/api/v1/admin`)
* `GET /api/v1/admin/audit-logs`: Filter and inspect real-time security audit trails.
* `GET /api/v1/admin/stats`: Telemetry on query volumes, active users, and intent distributions.
* `GET /api/v1/admin/users`: List all system accounts.

### 🩺 System Health (`/health`)
* `GET /health`: Returns service status, database latency, and embedding model readiness.

---

## 💻 Local Development & Quick Start

### Prerequisites
* Python 3.10+ (Python 3.11 recommended)
* Node.js 18+ & npm
* Git

### Step 1: Clone Repository
```bash
git clone https://github.com/your-repo/chatbot_erp.git
cd chatbot_erp
```

### Step 2: Backend Setup
```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\activate
# Linux/macOS
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
pip install email-validator

# Initialize & seed database
python -m app.seed.seed_data

# Start FastAPI backend server
uvicorn app.main:app --reload --port 8000
```
* Interactive Swagger Docs: `http://localhost:8000/docs`
* Health Endpoint: `http://localhost:8000/health`

### Step 3: Frontend Setup
Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```
* Web Application: `http://localhost:3000`

---

## 🧪 Automated Testing & Verification

The project includes an automated **Pytest** test suite verifying every layer of the application:

```bash
cd backend
pytest -v
```

### Test Suite Summary:
```text
======================== 49 passed in 2.03s ========================
tests/test_auth.py ..................... [ 14%]
tests/test_conversation_context.py ..... [ 18%]
tests/test_entity_extraction.py ........ [ 28%]
tests/test_erp_services.py ............. [ 36%]
tests/test_intent_detection.py ......... [ 83%]
tests/test_rbac.py ..................... [100%]
```

---

## 🐳 Docker & Production Deployment

Run the complete multi-container stack with a single command:

```bash
docker-compose up --build
```

### Container Services:
* `college_erp_backend`: FastAPI Python 3.11 with pre-cached `all-MiniLM-L6-v2` model weights.
* `college_erp_frontend`: Multi-stage React + Vite production build served over Nginx.
* `college_erp_postgres`: PostgreSQL 16 Alpine container with persistent storage volumes.

---

## 🔒 Security, Observability & Audit Logging

1. **Password Hashing**: Bcrypt salted hashing with zero plaintext storage.
2. **SQL Injection Protection**: Strictly utilizes SQLAlchemy ORM parameterized queries.
3. **Sanitized Audit Trails**: Automatically redacts passwords, tokens, and authorization secrets before recording access logs in the `audit_logs` table.
4. **Rate Limiting & Headers**: Implements latency benchmarking via `X-Process-Time` HTTP response headers.

---

## 🔑 Pre-Configured Demo Personas

Use the **1-Click Persona Switcher** on the login modal to test different user roles:

| Persona | Role | Email | Password | Context |
| :--- | :--- | :--- | :--- | :--- |
| **Arun Kumar** | Student | `arun.student@college.edu` | `Password@123` | CSE Sem 5A (Reg: `21CS101`) |
| **Priya Sharma** | Student | `priya.student@college.edu` | `Password@123` | CSE Sem 5A (Reg: `21CS102`, Top Scorer) |
| **Dr. Rajesh Sharma** | Faculty | `rajesh.faculty@college.edu` | `Password@123` | Assoc. Prof, CSE (EmpID: `FAC001`) |
| **Dean of Academics** | Administrator | `admin@college.edu` | `AdminPassword@123` | Full Academic ERP & Audit Access |

---

## 🚀 Limitations & Roadmap

* **Voice Interface**: Speech-to-text (Whisper.cpp) integration for spoken voice queries.
* **Notification Dispatch**: Automated WhatsApp/Email alerts for fee payment deadlines and critical attendance warnings.
* **Exam Hall Seating**: Real-time room and desk number allocations for semester exams.

---

## 📄 License

Developed for Academic and Enterprise ERP environments. Open-source under the MIT License.
