# Real-Time Multilingual Voice AI Agent
Clinical Appointment Booking System

## Overview

This project is a real-time multilingual healthcare voice AI agent capable of:

- Booking appointments
- Handling scheduling conflicts
- Managing multilingual interactions
- Voice input and voice output
- AI-powered intent extraction
- Real-time frontend/backend communication

The system supports:
- English
- Tamil
- Hindi

Built using:
- FastAPI (Python backend)
- Next.js + TypeScript frontend
- Groq LLM API
- Browser Speech Recognition + Speech Synthesis APIs

---

# Features

## Real-Time Voice Interaction
- Voice input using browser microphone
- AI-generated voice responses
- Speech-to-text and text-to-speech pipeline

## Multilingual Support
Supports:
- English (`en-US`)
- Tamil (`ta-IN`)
- Hindi (`hi-IN`)

Dynamic language switching is implemented in the frontend.

---

## AI Appointment Agent

The AI agent can:
- Book appointments
- Detect doctor names
- Extract time/date
- Handle conflicts
- Return structured responses

Example:

```json
{
  "intent": "book",
  "doctor": "cardiologist",
  "date": "tomorrow",
  "time": "11 AM"
}
```

---

# System Architecture

Frontend:
- Next.js
- React
- TailwindCSS
- Axios

Backend:
- FastAPI
- Python
- Groq LLM

AI Layer:
- Intent extraction
- Structured JSON parsing
- Tool orchestration

Scheduling Layer:
- Conflict checking
- Appointment booking
- Availability validation

Memory Layer:
- Session conversation memory
- Context retention across interactions

---

# Project Structure

```bash
voice-ai-agent/
│
├── frontend/
│   ├── src/app/page.tsx
│
├── backend/
│   ├── main.py
│   ├── agent_service.py
│   ├── appointment_service.py
│   └── .env
│
├── docs/
├── memory/
├── scheduler/
└── README.md
```

---

# Setup Instructions

## Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install fastapi uvicorn python-dotenv groq
```

Create `.env`

```env
GROQ_API_KEY=your_api_key
```

Run backend:

```bash
uvicorn main:app --reload
```

Backend runs at:

```bash
http://127.0.0.1:8000
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at:

```bash
http://localhost:3000
```

---

# Voice Features

## Voice Input
Uses:
- Web Speech API
- Browser microphone access

## Voice Output
Uses:
- SpeechSynthesis API

---

# Conflict Resolution

The system prevents:
- Double booking
- Duplicate time slots
- Invalid appointment scheduling

Example:
- Same doctor + same time → rejected

---

# Memory Design

Session memory stores:
- Recent user interactions
- AI responses
- Current conversation context

This allows:
- Context continuity
- Follow-up understanding
- Conversational awareness

---

# Latency Optimization

Optimizations:
- Lightweight FastAPI backend
- Groq low-latency inference
- Minimal frontend rendering
- Client-side speech synthesis

Approximate latency:
- Speech end to response:
  ~300–450ms

---

# Known Limitations

- No persistent database
- In-memory appointment storage
- Browser-dependent speech APIs
- No production authentication layer

---

# Future Improvements

- Redis-backed memory
- PostgreSQL persistence
- Twilio outbound calls
- Horizontal scalability
- WebSocket streaming
- Interrupt/barge-in handling
- Cloud deployment

---

# Demo Flow

1. User speaks appointment request
2. Speech converted to text
3. Backend processes request
4. AI extracts structured intent
5. Scheduling engine validates slot
6. Response returned to frontend
7. AI speaks confirmation response

---

# Technologies Used

Frontend:
- Next.js
- React
- TypeScript
- TailwindCSS

Backend:
- Python
- FastAPI
- Uvicorn

AI:
- Groq API
- Llama 3.3 70B

Voice:
- Web Speech API
- SpeechSynthesis API

---

# Author

Surya