import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { analyzeCode } from './services/api';
import type { DebugResponse } from './types';

function App() {
  const [code, setCode] = useState<string>('// Paste your code here');
  const [language, setLanguage] = useState<string>('typescript');
  const [feedback, setFeedback] = useState<DebugResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleDebug = async () => {
    setIsLoading(true);
    try {
      const result = await analyzeCode({ language, code });
      setFeedback(result);
    } catch (error) {
      console.error(error);
      alert("Error analyzing code. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      {/* Left Panel: Editor */}
      <div style={{ flex: 1, padding: '1rem', borderRight: '1px solid #ccc' }}>
        <h2>Code Input</h2>
        <div style={{ marginBottom: '1rem' }}>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="typescript">TypeScript</option>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
          </select>
          <button
            onClick={handleDebug}
            disabled={isLoading}
            style={{ marginLeft: '1rem', padding: '0.5rem 1rem' }}
          >
            {isLoading ? 'Analyzing...' : 'Debug Code'}
          </button>
        </div>

        <Editor
          height="80vh"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || '')}
        />
      </div>

      {/* Right Panel: Feedback */}
      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', backgroundColor: '#f9f9f9' }}>
        <h2>AI Feedback</h2>
        {feedback ? (
          <div>
            <h3>Explanation</h3>
            <p>{feedback.bug_explanation}</p>

            <h3>Suggested Fix</h3>
            <p>{feedback.suggested_fix}</p>

            <h3>Improved Code</h3>
            <pre style={{ backgroundColor: '#2d2d2d', color: '#fff', padding: '1rem', borderRadius: '4px' }}>
              <code>{feedback.improved_code}</code>
            </pre>
          </div>
        ) : (
          <p>Submit code to see AI feedback here.</p>
        )}
      </div>
    </div>
  );
}

export default App;