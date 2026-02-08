/**
 * UI utilities for managing chat and log display
 */

/**
 * Add a message to the chat area
 * @param {string} text - Message text
 * @param {string} sender - 'user' or 'bot'
 * @param {HTMLElement} chatArea - Chat container element
 */
export function addMessage(text, sender, chatArea) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    chatArea.appendChild(messageDiv);

    // Scroll to bottom
    chatArea.scrollTop = chatArea.scrollHeight;
}

/**
 * Add loading indicator to chat
 * @param {HTMLElement} chatArea - Chat container element
 * @returns {string} Loading element ID
 */
export function addLoadingIndicator(chatArea) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.id = `loading-${Date.now()}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content loading';
    contentDiv.innerHTML = '<span></span><span></span><span></span>';

    messageDiv.appendChild(contentDiv);
    chatArea.appendChild(messageDiv);

    // Scroll to bottom
    chatArea.scrollTop = chatArea.scrollHeight;

    return messageDiv.id;
}

/**
 * Remove loading indicator from chat
 * @param {string} loadingId - Loading element ID
 */
export function removeLoadingIndicator(loadingId) {
    const element = document.getElementById(loadingId);
    if (element) {
        element.remove();
    }
}

/**
 * Clear chat area and show welcome message
 * @param {HTMLElement} chatArea - Chat container element
 */
export function clearChat(chatArea) {
    chatArea.innerHTML = `
        <div class="welcome-message">
            <h2>Welcome to LangChain Chat</h2>
            <p>Ask me anything about LangChain or any other topic!</p>
        </div>
    `;
}

/**
 * Display logs in the logs panel
 * @param {Array<string>} logs - Array of log entries
 * @param {HTMLElement} logsContent - Logs container element
 */
export function displayLogs(logs, logsContent) {
    if (logs.length === 0) {
        logsContent.innerHTML = '<div class="logs-empty">No logs yet</div>';
        return;
    }

    logsContent.innerHTML = '';

    logs.forEach(log => {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';

        // Parse log type from the log message
        let type = 'info';
        let displayText = log;

        if (log.includes('[ERROR]')) {
            type = 'error';
            displayText = log.replace(/\[ERROR\]/g, '').trim();
        } else if (log.includes('[SUCCESS]')) {
            type = 'success';
            displayText = log.replace(/\[SUCCESS\]/g, '').trim();
        } else if (log.includes('[WARNING]')) {
            type = 'warning';
            displayText = log.replace(/\[WARNING\]/g, '').trim();
        } else if (log.includes('[INFO]')) {
            type = 'info';
            displayText = log.replace(/\[INFO\]/g, '').trim();
        }

        logEntry.textContent = displayText;
        logEntry.classList.add(type);
        logEntry.title = log; // Show full log on hover
        logsContent.appendChild(logEntry);
    });

    // Scroll to bottom
    logsContent.scrollTop = logsContent.scrollHeight;
}

/**
 * Show error message in chat
 * @param {string} errorMessage - Error message text
 * @param {HTMLElement} chatArea - Chat container element
 */
export function showError(errorMessage, chatArea) {
    addMessage(`Error: ${errorMessage}`, 'bot', chatArea);
}
