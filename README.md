# AI Debugger 

AI Debugger is a full-stack web application that leverages the power of Google's Gemini AI to automatically analyze code, explain bugs, and suggest improvements. It features a dual-pane code editor interface that allows developers to paste their code and get immediate AI-driven feedback.

##  Project Architecture

The project is structured as a modern full-stack application, separated into independent frontend and backend services:

### 1. Frontend (React + Vite)
- **Framework:** React 19 built with Vite for lightning-fast HMR and optimized builds.
- **Language:** TypeScript for type-safe code.
- **Editor:** Integrates `@monaco-editor/react` to provide a VS Code-like coding experience right in the browser.
- **UI:** A clean, dual-pane interface with the code editor on the left and structured AI feedback (Explanation, Suggested Fix, Improved Code) on the right.

### 2. Backend (FastAPI + Python)
- **Framework:** FastAPI, providing a high-performance, async-ready REST API.
- **AI Integration:** Uses the `google-generativeai` SDK to communicate with Google's Gemini API (specifically `gemini-2.5-flash`).
- **Validation:** Uses Pydantic for strict request payload validation.
- **Endpoint:** Exposes a `POST /api/debug` endpoint that receives the code snippet, language, and optional error messages, then prompts the LLM to return structured JSON feedback.

---

## Technologies Used

### Frontend
- React 19
- TypeScript
- Vite
- Monaco Editor
- ESLint

### Backend
- Python 3.10+
- FastAPI
- Uvicorn
- Google Generative AI (Gemini) SDK
- Pydantic
- python-dotenv

---

## 📂 Project Structure

```
AI-debugger/
│
├── frontend/                 # React frontend application
│   ├── src/                  # Source files (App.tsx, main.tsx, etc.)
│   ├── public/               # Static assets
│   ├── package.json          # Node dependencies and scripts
│   ├── vite.config.ts        # Vite configuration
│   └── Dockerfile            # Docker configuration for frontend
│
├── backend/                  # FastAPI backend application
│   ├── main.py               # Application entry point and API routes
│   ├── services/             # Business logic (llm_service.py)
│   ├── requirements.txt      # Python dependencies
│   ├── .env                  # Environment variables (API keys)
│   └── Dockerfile            # Docker configuration for backend
│
└── README.md                 # This documentation file
```

---

##  Getting Started

Follow these steps to run the project locally.

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- A [Google Gemini API Key](https://aistudio.google.com/app/apikey)

### 1. Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Configure environment variables:
   Create a `.env` file in the `backend/` directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_api_key_here
   ```
5. Start the backend server:
   ```bash
   python -m uvicorn main:app --reload
   ```
   *The backend will be running at `http://127.0.0.1:8000`*

### 2. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will be running at `http://localhost:5173`*

---

## Docker Deployment
Both frontend and backend include `Dockerfile`s, meaning they can be containerized and easily deployed to platforms like Google Cloud Run, AWS App Runner, or managed via Docker Compose.

---

## Building from Scratch

If you'd like to rebuild this project completely from scratch, here is a step-by-step guide on how to set up both the backend and frontend.

### 1. Initialize the Backend
1. Create a new directory for the backend and navigate into it:
   ```bash
   mkdir backend && cd backend
   ```
2. Initialize a Python virtual environment:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```
3. Install the required Python packages:
   ```bash
   pip install fastapi uvicorn google-generativeai pydantic python-dotenv
   ```
4. Generate your dependencies file (`requirements.txt`):
   ```bash
   pip freeze > requirements.txt
   ```
5. Generate your core boilerplate files and directories:
   ```bash
   mkdir services
   # On Windows PowerShell, use 'New-Item' or 'echo >' instead of 'touch'
   touch main.py .env services/llm_service.py
   ```
   *Open `.env` and add your `GEMINI_API_KEY`.*

### 2. Initialize the Frontend
1. Go back to your root project directory:
   ```bash
   cd ..
   ```
2. Generate a new React application and its boilerplate dependencies using Vite:
   ```bash
   npm create vite@latest frontend -- --template react-ts
   ```
3. Navigate into the frontend directory and generate your `node_modules` and `package-lock.json` by installing the base dependencies:
   ```bash
   cd frontend
   npm install
   ```
4. Install Monaco Editor for the code editing interface:
   ```bash
   npm install @monaco-editor/react
   ```
5. Clear out the default Vite boilerplate and set up your application logic inside `src/App.tsx`. Make sure to call your local backend endpoint (e.g., `http://127.0.0.1:8000/api/debug`) using standard `fetch` functions.

### 3. Connect the Two and Run
Ensure your FastAPI backend has **CORS middleware** configured to allow cross-origin requests from your frontend's local server (usually `http://localhost:5173`). 

To run the full stack, you need to start both servers in separate terminal windows:

**Run the Backend:**
1. Navigate to the `backend` directory.
2. Activate your virtual environment (`source .venv/bin/activate`).
3. Start the FastAPI server:
   ```bash
   python -m uvicorn main:app --reload
   ```

**Run the Frontend:**
1. Navigate to the `frontend` directory.
2. Start the Vite development server:
   ```bash
   npm run dev
   ```

Once both are running, open your browser to `http://localhost:5173`. Your React interface will successfully send code payloads to your Python API, which forwards them to the Gemini SDK for AI analysis!

---

## Author
**Lyno Takudzwa Chihwehwete**
Made For GDG Pace University

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
