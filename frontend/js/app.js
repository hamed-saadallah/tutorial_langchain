/**
 * Main application logic
 */

import { sendChatMessage, fetchLogs, checkServerHealth, API_CONFIG } from './api.js';
import { 
    addMessage, 
    addLoadingIndicator, 
    removeLoadingIndicator, 
    clearChat, 
    displayLogs, 
    showError 
} from './ui.js';

/**
 * Initialize the chat application
 */
export function initializeApp() {
    // Get DOM elements
    const chatArea = document.getElementById('chatArea');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const logsContent = document.getElementById('logsContent');
    const clearLogsBtn = document.getElementById('clearLogsBtn');

    // State
    let isFirstMessage = true;
    let serverConnected = false;

    // Event listeners
    sendBtn.addEventListener('click', () => sendMessage());
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    clearLogsBtn.addEventListener('click', () => {
        logsContent.innerHTML = '<div class="logs-empty">Logs cleared</div>';
    });

    /**
     * Check server connection
     */
    async function checkConnection() {
        try {
            const data = await checkServerHealth();
            serverConnected = true;
            console.log('✓ Connected to server:', data);
        } catch (error) {
            console.error('✗ Cannot connect to server:', error);
            serverConnected = false;
        }
    }

    /**
     * Fetch and display logs
     */
    async function refreshLogs() {
        try {
            const logs = await fetchLogs();
            if (!serverConnected) {
                serverConnected = true;
                console.log('✓ Server connection restored');
            }
            displayLogs(logs, logsContent);
        } catch (error) {
            console.error('Error fetching logs:', error.message);
            if (serverConnected) {
                console.log('✗ Server connection lost');
                serverConnected = false;
            }
        }
    }

    /**
     * Send message to chat
     */
    async function sendMessage() {
        const message = userInput.value.trim();
        
        if (!message) return;

        // Clear welcome message on first message
        if (isFirstMessage) {
            clearChat(chatArea);
            isFirstMessage = false;
        }

        // Display user message
        addMessage(message, 'user', chatArea);
        userInput.value = '';
        sendBtn.disabled = true;

        // Show loading indicator
        const loadingId = addLoadingIndicator(chatArea);

        try {
            if (!serverConnected) {
                throw new Error('Server is not connected. Make sure it\'s running on port 3000');
            }

            console.log('Sending message:', message);
            
            const data = await sendChatMessage(message);
            
            console.log('Response data:', data);
            
            // Remove loading indicator
            removeLoadingIndicator(loadingId);

            // Display bot response
            if (data.response) {
                console.log('Adding message to chat:', data.response);
                addMessage(data.response, 'bot', chatArea);
            } else if (data.error) {
                addMessage(`Server Error: ${data.error}`, 'bot', chatArea);
            } else {
                console.log('No response or error in data:', data);
                addMessage('Sorry, I could not understand the response.', 'bot', chatArea);
            }
        } catch (error) {
            console.error('Error occurred:', error);
            console.error('Error message:', error.message);
            removeLoadingIndicator(loadingId);
            
            let errorMessage = error.message;
            if (error.message.includes('Failed to fetch')) {
                errorMessage += '. The server might not be running. Start it with: npm start';
            }
            
            showError(errorMessage, chatArea);
        } finally {
            sendBtn.disabled = false;
            userInput.focus();
        }
    }

    // Initialize on startup
    console.log('Initializing LangChain Chat Application...');
    checkConnection();
    refreshLogs();

    // Refresh logs periodically
    setInterval(refreshLogs, API_CONFIG.LOGS_REFRESH_INTERVAL);
}
