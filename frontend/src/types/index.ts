export interface DebugResponse {
    bug_explanation: string;
    suggested_fix: string;
    improved_code: string;
}

export interface DebugPayload {
    language: string;
    code: string;
    error_message?: string;
}