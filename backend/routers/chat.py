from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from typing import List, Optional
import os
from dotenv import load_dotenv
from google import genai

from routers.auth import get_current_user

load_dotenv()

router = APIRouter()

# Initialize Gemini API
GEMINI_API_KEY = "AIzaSyBjIe9bHlKFlTSof2EAEWAC-4u-iBNSc8U"

# Initialize Gemini client
if GEMINI_API_KEY:
    client = genai.Client(api_key=GEMINI_API_KEY)
else:
    client = None

# System prompt for the financial assistant
SYSTEM_PROMPT = """You are a helpful financial assistant for gig workers in India. 
You help users understand:
- Tax calculations and filing (Indian tax system)
- Income forecasting and predictions
- Savings strategies and goals
- Expense tracking and budgeting
- Financial planning for gig workers

Be friendly, concise, and provide practical advice. Always remind users that you provide general guidance and they should consult a tax professional for specific tax advice.

Keep responses under 200 words when possible."""

class ChatMessage(BaseModel):
    message: str
    conversation_history: Optional[List[dict]] = None

class ChatResponse(BaseModel):
    response: str
    success: bool

@router.post("/chat", response_model=ChatResponse)
async def chat_with_assistant(
    chat_data: ChatMessage,
    current_user: dict = Depends(get_current_user)
):
    """
    Chat with the AI assistant using Gemini API
    """
    if not GEMINI_API_KEY:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Gemini API key not configured. Please add GEMINI_API_KEY to your .env file."
        )
    
    if not client:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Gemini client not initialized. Please check your API key."
        )
    
    try:
        # Build conversation context
        conversation_parts = [SYSTEM_PROMPT]
        
        # Add conversation history if provided
        if chat_data.conversation_history:
            for msg in chat_data.conversation_history[-5:]:  # Last 5 messages for context
                if msg.get("sender") == "user":
                    conversation_parts.append(f"User: {msg.get('text', '')}")
                elif msg.get("sender") == "bot":
                    conversation_parts.append(f"Assistant: {msg.get('text', '')}")
        
        # Add current message
        conversation_parts.append(f"User: {chat_data.message}")
        conversation_parts.append("Assistant:")
        
        # Generate response using new API
        prompt = "\n".join(conversation_parts)
        
        # Try to list available models first (for debugging)
        try:
            models_list = list(client.models.list())
            print(f"Available models: {[m.name for m in models_list]}")
        except:
            pass
        
        # Use gemini-pro as the default model (most widely available)
        # Alternative models to try: "gemini-1.5-flash", "gemini-1.5-pro", "gemini-2.0-flash-exp", "gemini-3-pro-preview"
        model_name = "gemini-2.5-flash"
        
        response = client.models.generate_content(
            model=model_name,
            contents=prompt
        )
        
        # Extract text from response
        response_text = response.text.strip() if response.text else "I'm sorry, I couldn't generate a response. Please try again."
        
        return ChatResponse(
            response=response_text,
            success=True
        )
    
    except Exception as e:
        print(f"Gemini API error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get response from AI assistant: {str(e)}"
        )

