import os
import json
import google.generativeai as genai
from dotenv import load_dotenv
load_dotenv()

# Initialize Gemini 
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel('gemini-2.5-flash')

def analyze_code_with_gemini(language: str, code: str, error_message: str = "") -> dict:
    prompt = f"""
    You are an expert software debugger. Analyze the following {language} code.
    Error context (if any): {error_message}
    
    Respond ONLY with a valid JSON object matching this schema:
    {{
        "bug_explanation": "Brief explanation of the issue",
        "suggested_fix": "Explanation of how to fix it",
        "improved_code": "The fully corrected code"
    }}
    
    Code to analyze:
    {code}
    """
    
    try:
        response = model.generate_content(prompt)
        clean_text = response.text.replace("```json", "").replace("```", "").strip()
        return json.loads(clean_text)
    except Exception as e:
        print(f"\n❌ GEMINI API ERROR: {str(e)}\n")
        return {
            "bug_explanation": f"API Error: {str(e)}",
            "suggested_fix": "Check backend configuration.",
            "improved_code": code
        }