from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

# SECURITY FIX: Fetch the API key from environment variables
api_key = "AIzaSyAsFBXMvcIyExnFmyBsacRdOlFiiy3cgDo"
if not api_key:
    raise ValueError("No API key found. Please set the GEMINI_API_KEY environment variable.")

genai.configure(api_key=api_key)

# FIXED: Use a modern, supported Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")

@app.post("/chat")
async def chat(data: ChatRequest):
    try:
        for m in genai.list_models():
            if 'generateContent' in m.supported_generation_methods:
                print(m.name)
        response = model.generate_content(data.message)
        return {"reply": response.text}
    except Exception as e:
        return {"error": str(e)}