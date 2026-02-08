/**
 * API Configuration and utilities
 */

export const API_CONFIG = {
    BASE_URL: 'http://localhost:3000',
    ENDPOINTS: {
        CHAT: '/chat',
        LOGS: '/logs',
        HEALTH: '/health'
    },
    LOGS_REFRESH_INTERVAL: 500 // milliseconds
};

/**
 * Fetch chat response from server
 * @param {string} message - User message
 * @returns {Promise<Object>} Response object with 'response' or 'error' field
 */
export async function sendChatMessage(message) {
    const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CHAT}?message=${encodeURIComponent(message)}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
}

/**
 * Fetch logs from server
 * @returns {Promise<Array>} Array of log entries
 */
export async function fetchLogs() {
    const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGS}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.logs || [];
}

/**
 * Check server health
 * @returns {Promise<Object>} Server status
 */
export async function checkServerHealth() {
    const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.HEALTH}`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    if (!response.ok) {
        throw new Error(`Server health check failed: ${response.status}`);
    }

    return await response.json();
}
