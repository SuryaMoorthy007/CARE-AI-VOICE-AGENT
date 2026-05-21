from groq import Groq
from dotenv import load_dotenv
import os
import json

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

SYSTEM_PROMPT = """
You are a multilingual healthcare appointment assistant.

Extract:
- intent
- doctor
- date
- time

Return ONLY valid JSON.

Example:
{
  "intent": "book",
  "doctor": "cardiologist",
  "date": "tomorrow",
  "time": "10 AM"
}
"""

def process_user_message(message: str):

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": message
            }
        ],
        temperature=0,
        max_tokens=200
    )

    content = completion.choices[0].message.content

    content = content.replace("```json", "")
    content = content.replace("```", "")
    content = content.strip()

    try:
        return json.loads(content)

    except Exception as e:

        return {
            "intent": "unknown",
            "raw_response": content,
            "error": str(e)
        }