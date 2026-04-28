import type { DebugPayload, DebugResponse } from '../types';

const API_BASE = 'http://localhost:8000/api';

export const analyzeCode = async (payload: DebugPayload): Promise<DebugResponse> => {
    const response = await fetch(`${API_BASE}/debug`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
    });

    if (!response.ok) {
        throw new Error('Failed to analyze code');
    }

    return response.json();
};