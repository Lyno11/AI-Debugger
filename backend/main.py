from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from services.llm_service import analyze_code_with_gemini

app = FastAPI(title="AI Debugger API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DebugRequest(BaseModel):
    language: str
    code: str
    error_message: str | None = None

@app.post("/api/debug")
async def debug_endpoint(payload: DebugRequest):
    result = analyze_code_with_gemini(
        language=payload.language,
        code=payload.code,
        error_message=payload.error_message
    )
    if "API Error" in result.get("bug_explanation", ""):
        raise HTTPException(status_code=500, detail=result["bug_explanation"])
    
    return result