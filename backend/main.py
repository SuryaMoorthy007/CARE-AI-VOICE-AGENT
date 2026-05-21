from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from agent_service import process_user_message
from appointment_service import book_appointment

app = FastAPI(title="Voice AI Agent")

conversation_memory = []

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserMessage(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "status": "running",
        "service": "Real-Time Multilingual Voice AI Agent"
    }


@app.post("/chat")
def chat(user_message: UserMessage):

    # Reset session memory for stable demo
    conversation_memory.clear()

    # Store current message
    conversation_memory.append(user_message.message)

    # Process AI request
    ai_response = process_user_message(
        "\n".join(conversation_memory[-5:])
    )

    # Save AI response
    conversation_memory.append(str(ai_response))

    intent = ai_response.get("intent")

    booking_result = None

    # Appointment booking logic
    if intent == "book":

        booking_result = book_appointment(
            ai_response.get("doctor"),
            ai_response.get("date"),
            ai_response.get("time")
        )

    return {
        "success": True,
        "ai_response": ai_response,
        "booking_result": booking_result
    }