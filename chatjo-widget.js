/**
 * ChatJo Widget - KI-gestützter ChatBot für www.jochenkootz.de
 * Version 1.0.0
 * 
 * Verwendung:
 * <script src="chatjo-widget.js"></script>
 * <script>
 *   ChatJo.init({
 *     apiUrl: 'https://your-api-url.com/api',
 *     primaryColor: '#667eea',
 *     position: 'bottom-right'
 *   });
 * </script>
 */

(function() {
    'use strict';
    
    // Widget-Konfiguration
    let config = {
        apiUrl: 'http://localhost:5000/api',
        primaryColor: '#667eea',
        position: 'bottom-right',
        welcomeMessage: 'Hallo! 👋 Ich bin ChatJo. Wie kann ich Dir helfen?',
        placeholder: 'Schreibe eine Nachricht...',
        title: 'ChatJo',
        subtitle: 'Dein Begleiter für berufliche Neuorientierung'
    };
    
    // Session-ID generieren
    function generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    let sessionId = generateSessionId();
    let isOpen = false;
    let isTyping = false;
    
    // CSS-Styles injizieren
    function injectStyles() {
        const styles = `
            /* ChatJo Widget Styles */
            #chatjo-widget-container {
                position: fixed;
                ${config.position.includes('bottom') ? 'bottom: 20px;' : 'top: 20px;'}
                ${config.position.includes('right') ? 'right: 20px;' : 'left: 20px;'}
                z-index: 9999;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            }
            
            #chatjo-button {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: ${config.primaryColor};
                border: none;
                cursor: pointer;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s ease;
                position: relative;
            }
            
            #chatjo-button:hover {
                transform: scale(1.1);
                box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
            }
            
            #chatjo-button svg {
                width: 28px;
                height: 28px;
                fill: white;
            }
            
            #chatjo-button.open svg.chat-icon {
                display: none;
            }
            
            #chatjo-button svg.close-icon {
                display: none;
            }
            
            #chatjo-button.open svg.close-icon {
                display: block;
            }
            
            #chatjo-chat-window {
                position: absolute;
                ${config.position.includes('bottom') ? 'bottom: 80px;' : 'top: 80px;'}
                ${config.position.includes('right') ? 'right: 0;' : 'left: 0;'}
                width: 380px;
                height: 600px;
                max-height: calc(100vh - 120px);
                background: white;
                border-radius: 16px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
                display: none;
                flex-direction: column;
                overflow: hidden;
                animation: slideUp 0.3s ease;
            }
            
            #chatjo-chat-window.open {
                display: flex;
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .chatjo-header {
                background: ${config.primaryColor};
                color: white;
                padding: 20px;
                display: flex;
                align-items: center;
                gap: 12px;
            }
            
            .chatjo-avatar {
                width: 40px;
                height: 40px;
                border-radius: 50%;
                background: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
            }
            
            .chatjo-header-text h3 {
                margin: 0;
                font-size: 18px;
                font-weight: 600;
            }
            
            .chatjo-header-text p {
                margin: 4px 0 0 0;
                font-size: 13px;
                opacity: 0.9;
            }
            
            .chatjo-messages {
                flex: 1;
                overflow-y: auto;
                padding: 20px;
                background: #f8f9fa;
            }
            
            .chatjo-message {
                margin-bottom: 16px;
                display: flex;
                gap: 8px;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            .chatjo-message.user {
                flex-direction: row-reverse;
            }
            
            .chatjo-message-avatar {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                background: ${config.primaryColor};
                color: white;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 14px;
                flex-shrink: 0;
            }
            
            .chatjo-message.user .chatjo-message-avatar {
                background: #6c757d;
            }
            
            .chatjo-message-content {
                max-width: 75%;
                padding: 12px 16px;
                border-radius: 16px;
                background: white;
                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
                line-height: 1.5;
                font-size: 14px;
            }
            
            .chatjo-message.user .chatjo-message-content {
                background: ${config.primaryColor};
                color: white;
            }
            
            .chatjo-typing {
                display: none;
                align-items: center;
                gap: 8px;
                padding: 12px 16px;
                background: white;
                border-radius: 16px;
                width: fit-content;
                box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
            }
            
            .chatjo-typing.active {
                display: flex;
            }
            
            .chatjo-typing-dot {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #6c757d;
                animation: typing 1.4s infinite;
            }
            
            .chatjo-typing-dot:nth-child(2) {
                animation-delay: 0.2s;
            }
            
            .chatjo-typing-dot:nth-child(3) {
                animation-delay: 0.4s;
            }
            
            @keyframes typing {
                0%, 60%, 100% {
                    transform: translateY(0);
                    opacity: 0.7;
                }
                30% {
                    transform: translateY(-10px);
                    opacity: 1;
                }
            }
            
            .chatjo-input-container {
                padding: 16px;
                background: white;
                border-top: 1px solid #e9ecef;
                display: flex;
                gap: 8px;
            }
            
            .chatjo-input {
                flex: 1;
                padding: 12px 16px;
                border: 1px solid #dee2e6;
                border-radius: 24px;
                font-size: 14px;
                outline: none;
                transition: border-color 0.2s;
            }
            
            .chatjo-input:focus {
                border-color: ${config.primaryColor};
            }
            
            .chatjo-send-button {
                width: 44px;
                height: 44px;
                border-radius: 50%;
                background: ${config.primaryColor};
                border: none;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s;
            }
            
            .chatjo-send-button:hover {
                transform: scale(1.05);
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
            }
            
            .chatjo-send-button:disabled {
                opacity: 0.5;
                cursor: not-allowed;
            }
            
            .chatjo-send-button svg {
                width: 20px;
                height: 20px;
                fill: white;
            }
            
            /* Mobile Responsive */
            @media (max-width: 480px) {
                #chatjo-chat-window {
                    width: calc(100vw - 40px);
                    height: calc(100vh - 120px);
                }
            }
            
            /* Scrollbar Styling */
            .chatjo-messages::-webkit-scrollbar {
                width: 6px;
            }
            
            .chatjo-messages::-webkit-scrollbar-track {
                background: transparent;
            }
            
            .chatjo-messages::-webkit-scrollbar-thumb {
                background: #dee2e6;
                border-radius: 3px;
            }
            
            .chatjo-messages::-webkit-scrollbar-thumb:hover {
                background: #adb5bd;
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = styles;
        document.head.appendChild(styleSheet);
    }
    
    // HTML-Struktur erstellen
    function createWidget() {
        const container = document.createElement('div');
        container.id = 'chatjo-widget-container';
        container.innerHTML = `
            <button id="chatjo-button" aria-label="Chat öffnen">
                <svg class="chat-icon" viewBox="0 0 24 24">
                    <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z"/>
                </svg>
                <svg class="close-icon" viewBox="0 0 24 24">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
            </button>
            
            <div id="chatjo-chat-window">
                <div class="chatjo-header">
                    <div class="chatjo-avatar">🤖</div>
                    <div class="chatjo-header-text">
                        <h3>${config.title}</h3>
                        <p>${config.subtitle}</p>
                    </div>
                </div>
                
                <div class="chatjo-messages" id="chatjo-messages">
                    <div class="chatjo-message bot">
                        <div class="chatjo-message-avatar">🤖</div>
                        <div class="chatjo-message-content">${config.welcomeMessage}</div>
                    </div>
                </div>
                
                <div class="chatjo-input-container">
                    <input 
                        type="text" 
                        class="chatjo-input" 
                        id="chatjo-input"
                        placeholder="${config.placeholder}"
                        autocomplete="off"
                    />
                    <button class="chatjo-send-button" id="chatjo-send-button" aria-label="Nachricht senden">
                        <svg viewBox="0 0 24 24">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(container);
    }
    
    // Nachricht zum Chat hinzufügen
    function addMessage(content, isUser = false) {
        const messagesContainer = document.getElementById('chatjo-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatjo-message ${isUser ? 'user' : 'bot'}`;
        messageDiv.innerHTML = `
            <div class="chatjo-message-avatar">${isUser ? '👤' : '🤖'}</div>
            <div class="chatjo-message-content">${content}</div>
        `;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    // Typing-Indikator anzeigen/verstecken
    function showTypingIndicator() {
        const messagesContainer = document.getElementById('chatjo-messages');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatjo-message bot';
        typingDiv.id = 'chatjo-typing-indicator';
        typingDiv.innerHTML = `
            <div class="chatjo-message-avatar">🤖</div>
            <div class="chatjo-typing active">
                <div class="chatjo-typing-dot"></div>
                <div class="chatjo-typing-dot"></div>
                <div class="chatjo-typing-dot"></div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function hideTypingIndicator() {
        const typingIndicator = document.getElementById('chatjo-typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
    
    // Nachricht an API senden
    async function sendMessage(message) {
        try {
            const response = await fetch(`${config.apiUrl}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: message,
                    session_id: sessionId
                })
            });
            
            if (!response.ok) {
                throw new Error('Netzwerkfehler');
            }
            
            const data = await response.json();
            return data.response;
        } catch (error) {
            console.error('ChatJo Fehler:', error);
            return 'Entschuldigung, es gab ein technisches Problem. Bitte versuche es später erneut oder kontaktiere uns direkt unter jochen@jochenkootz.de';
        }
    }
    
    // Nachricht verarbeiten
    async function handleSendMessage() {
        const input = document.getElementById('chatjo-input');
        const sendButton = document.getElementById('chatjo-send-button');
        const message = input.value.trim();
        
        if (!message || isTyping) return;
        
        // Benutzernachricht anzeigen
        addMessage(message, true);
        input.value = '';
        
        // UI-Status aktualisieren
        isTyping = true;
        sendButton.disabled = true;
        input.disabled = true;
        showTypingIndicator();
        
        // Nachricht an API senden
        const response = await sendMessage(message);
        
        // Antwort anzeigen
        hideTypingIndicator();
        addMessage(response, false);
        
        // UI-Status zurücksetzen
        isTyping = false;
        sendButton.disabled = false;
        input.disabled = false;
        input.focus();
    }
    
    // Event-Listener einrichten
    function setupEventListeners() {
        const button = document.getElementById('chatjo-button');
        const chatWindow = document.getElementById('chatjo-chat-window');
        const input = document.getElementById('chatjo-input');
        const sendButton = document.getElementById('chatjo-send-button');
        
        // Chat öffnen/schließen
        button.addEventListener('click', () => {
            isOpen = !isOpen;
            button.classList.toggle('open');
            chatWindow.classList.toggle('open');
            if (isOpen) {
                input.focus();
            }
        });
        
        // Nachricht senden (Button)
        sendButton.addEventListener('click', handleSendMessage);
        
        // Nachricht senden (Enter-Taste)
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSendMessage();
            }
        });
    }
    
    // Widget initialisieren
    window.ChatJo = {
        init: function(userConfig) {
            // Konfiguration überschreiben
            config = { ...config, ...userConfig };
            
            // Widget erstellen
            injectStyles();
            createWidget();
            setupEventListeners();
            
            console.log('ChatJo Widget initialisiert ✓');
        }
    };
})();

