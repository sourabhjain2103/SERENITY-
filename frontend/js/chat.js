// AI Chat functionality for Mental Health Platform

class ChatBot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendButton = document.getElementById('sendButton');
        this.isTyping = false;
        this.conversationHistory = [];
        this.userMood = null;
        this.sessionId = this.generateSessionId();
        
        this.init();
    }

    init() {
        if (this.sendButton) {
            this.sendButton.addEventListener('click', () => this.sendMessage());
        }
        
        if (this.chatInput) {
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    this.sendMessage();
                }
            });
            
            // Show typing indicator when user is typing
            this.chatInput.addEventListener('input', () => {
                if (this.chatInput.value.length > 0) {
                    this.showUserIsTyping();
                } else {
                    this.hideUserIsTyping();
                }
            });
        }
        
        // Add initial greeting message
        setTimeout(() => {
            this.addBotMessage("Hi there! I'm here to provide mental health support and coping strategies. Everything we discuss is completely confidential. How can I help you today?");
        }, 1000);
    }

    generateSessionId() {
        return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    async sendMessage() {
        const message = this.chatInput.value.trim();
        if (!message) return;

        // Add user message to chat
        this.addUserMessage(message);
        this.chatInput.value = '';
        
        // Add to conversation history
        this.conversationHistory.push({
            role: 'user',
            content: message,
            timestamp: new Date().toISOString()
        });

        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            // Process message and get AI response
            const response = await this.processMessage(message);
            
            // Remove typing indicator
            this.hideTypingIndicator();
            
            // Add bot response
            this.addBotMessage(response);
            
            // Add to conversation history
            this.conversationHistory.push({
                role: 'bot',
                content: response,
                timestamp: new Date().toISOString()
            });
            
        } catch (error) {
            console.error('Chat error:', error);
            this.hideTypingIndicator();
            this.addBotMessage("I'm sorry, I'm having trouble responding right now. Please try again in a moment, or consider reaching out to our crisis helpline if this is urgent.");
        }
    }

    async processMessage(message) {
        // Analyze message sentiment and intent
        const analysis = this.analyzeMessage(message);
        
        // Check for crisis indicators
        if (analysis.isCrisis) {
            return this.handleCrisisResponse();
        }
        
        // Check for specific mental health topics
        if (analysis.topic) {
            return this.getTopicResponse(analysis.topic, analysis.sentiment);
        }
        
        // Generate contextual response based on conversation history
        return this.generateContextualResponse(message, analysis);
    }

    analyzeMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Crisis keywords
        const crisisKeywords = [
            'suicide', 'kill myself', 'end it all', 'can\'t go on', 'want to die',
            'self harm', 'hurt myself', 'no point living', 'better off dead'
        ];
        
        // Mental health topics
        const topics = {
            anxiety: ['anxious', 'anxiety', 'worried', 'panic', 'nervous', 'stress'],
            depression: ['depressed', 'depression', 'sad', 'hopeless', 'empty', 'worthless'],
            sleep: ['sleep', 'insomnia', 'tired', 'exhausted', 'can\'t sleep'],
            academic: ['study', 'exam', 'grades', 'college', 'academic', 'pressure'],
            social: ['lonely', 'friends', 'social', 'isolated', 'relationship'],
            family: ['family', 'parents', 'home', 'family problems']
        };
        
        // Check for crisis
        const isCrisis = crisisKeywords.some(keyword => lowerMessage.includes(keyword));
        
        // Identify topic
        let topic = null;
        for (const [key, keywords] of Object.entries(topics)) {
            if (keywords.some(keyword => lowerMessage.includes(keyword))) {
                topic = key;
                break;
            }
        }
        
        // Simple sentiment analysis
        const positiveWords = ['good', 'better', 'happy', 'great', 'fine', 'okay'];
        const negativeWords = ['bad', 'worse', 'terrible', 'awful', 'horrible', 'difficult'];
        
        let sentiment = 'neutral';
        if (positiveWords.some(word => lowerMessage.includes(word))) {
            sentiment = 'positive';
        } else if (negativeWords.some(word => lowerMessage.includes(word))) {
            sentiment = 'negative';
        }
        
        return { isCrisis, topic, sentiment };
    }

    handleCrisisResponse() {
        return `I'm very concerned about what you're going through. Your life has value and there are people who want to help you.

**Please reach out immediately:**
• Crisis Helpline: 1-800-CRISIS (available 24/7)
• Campus Counseling: ext. 2200
• Emergency Services: 911

You don't have to go through this alone. Would you like me to help you connect with immediate professional support?`;
    }

    getTopicResponse(topic, sentiment) {
        const responses = {
            anxiety: {
                positive: "I'm glad you're feeling a bit better about your anxiety. Here are some techniques that can help maintain that progress:\n\n• Practice deep breathing exercises\n• Try progressive muscle relaxation\n• Consider mindfulness meditation\n• Regular exercise can help reduce anxiety\n\nWould you like me to guide you through a quick breathing exercise?",
                negative: "I understand you're struggling with anxiety - that can be really overwhelming. Here are some immediate coping strategies:\n\n• Try the 4-7-8 breathing technique\n• Ground yourself using the 5-4-3-2-1 method\n• Challenge anxious thoughts with facts\n• Consider talking to a counselor\n\nWould you like me to walk you through one of these techniques?",
                neutral: "Anxiety is very common among college students. Here are some helpful strategies:\n\n• Deep breathing exercises\n• Regular sleep schedule\n• Limit caffeine intake\n• Practice mindfulness\n• Physical exercise\n\nWould you like specific guidance on any of these approaches?"
            },
            depression: {
                positive: "I'm happy to hear you're having a better moment. It's important to recognize and build on these positive feelings:\n\n• Keep a mood journal\n• Engage in activities you enjoy\n• Connect with supportive friends\n• Maintain a routine\n\nWhat has been helping you feel better lately?",
                negative: "I hear that you're struggling with difficult feelings. Depression can make everything feel overwhelming, but there are ways to cope:\n\n• Talk to someone you trust\n• Try to maintain basic self-care\n• Consider counseling services\n• Small steps count - even getting out of bed is an achievement\n\nYou're not alone in this. Would you like help finding professional support?",
                neutral: "Depression affects many students. Here are some supportive strategies:\n\n• Maintain a daily routine\n• Get regular exercise and sunlight\n• Connect with others regularly\n• Practice self-compassion\n• Consider professional counseling\n\nHow long have you been feeling this way?"
            },
            sleep: {
                positive: "Good sleep is so important for mental health. Here are tips to maintain healthy sleep:\n\n• Keep a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Avoid screens before bed\n• Keep your room cool and dark\n\nWhat's been working well for your sleep?",
                negative: "Sleep problems can really impact your mental health. Here are some strategies that might help:\n\n• Try relaxation techniques before bed\n• Avoid caffeine late in the day\n• Create a sleep-friendly environment\n• Consider if stress is affecting your sleep\n\nWould you like me to suggest some relaxation exercises?",
                neutral: "Sleep issues are common in college. Here are some helpful tips:\n\n• Stick to a sleep schedule\n• Limit naps during the day\n• Exercise regularly (but not close to bedtime)\n• Manage stress and worry\n\nWhat's your current sleep schedule like?"
            }
        };
        
        return responses[topic]?.[sentiment] || this.getGeneralResponse(sentiment);
    }

    generateContextualResponse(message, analysis) {
        // Check for greeting
        const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
        if (greetings.some(greeting => message.toLowerCase().includes(greeting))) {
            return "Hello! I'm here to support you with any mental health concerns you might have. What's on your mind today?";
        }
        
        // Check for gratitude
        if (message.toLowerCase().includes('thank')) {
            return "You're very welcome! I'm here whenever you need support. Taking care of your mental health is really important. Is there anything else you'd like to talk about?";
        }
        
        // Check for help request
        if (message.toLowerCase().includes('help')) {
            return "I'm here to help! I can provide:\n\n• Coping strategies for stress and anxiety\n• Information about mental health resources\n• Support for academic and personal challenges\n• Guidance on when to seek professional help\n\nWhat would be most helpful for you right now?";
        }
        
        return this.getGeneralResponse(analysis.sentiment);
    }

    getGeneralResponse(sentiment) {
        const responses = {
            positive: [
                "That's great to hear! It sounds like things are going well for you. What's been helping you feel positive?",
                "I'm glad you're feeling good! Maintaining positive mental health is important. What strategies work best for you?",
                "It's wonderful that you're in a good place. How can I help you maintain this positive outlook?"
            ],
            negative: [
                "I hear that you're going through a difficult time. It takes courage to reach out, and I'm here to support you. Can you tell me more about what's been challenging?",
                "It sounds like you're struggling right now. That's completely understandable - everyone goes through tough times. What's been the most difficult part for you?",
                "I'm sorry you're having a hard time. Your feelings are valid, and it's okay to not be okay. What kind of support would be most helpful right now?"
            ],
            neutral: [
                "I'm here to listen and support you. What's been on your mind lately?",
                "Thank you for sharing with me. Can you tell me more about what you're experiencing?",
                "I appreciate you reaching out. What would you like to talk about today?",
                "How have you been feeling recently? I'm here to provide support and resources that might help."
            ]
        };
        
        const responseArray = responses[sentiment] || responses.neutral;
        return responseArray[Math.floor(Math.random() * responseArray.length)];
    }

    addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user-message';
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${this.escapeHtml(message)}</p>
                <span class="message-time">${this.formatTime(new Date())}</span>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot-message';
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${this.formatBotMessage(message)}</p>
                <span class="message-time">${this.formatTime(new Date())}</span>
            </div>
        `;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        if (this.isTyping) return;
        
        this.isTyping = true;
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = this.chatMessages.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    showUserIsTyping() {
        // Could implement visual feedback for when user is typing
    }

    hideUserIsTyping() {
        // Could implement visual feedback for when user stops typing
    }

    formatBotMessage(message) {
        // Convert markdown-style formatting to HTML
        return message
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>')
            .replace(/•/g, '•');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
}

// Initialize chat when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('chatMessages')) {
        window.chatBot = new ChatBot();
    }
});

// Add CSS for typing indicator
const chatCSS = `
<style>
.typing-indicator .message-content {
    background-color: #667eea !important;
    border-radius: 18px 18px 18px 5px;
    padding: 10px 15px;
    max-width: 70%;
}

.typing-dots {
    display: flex;
    align-items: center;
    gap: 4px;
}

.typing-dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.7);
    animation: typing 1.4s infinite ease-in-out;
}

.typing-dots span:nth-child(1) { animation-delay: -0.32s; }
.typing-dots span:nth-child(2) { animation-delay: -0.16s; }

@keyframes typing {
    0%, 80%, 100% {
        transform: scale(0);
        opacity: 0.5;
    }
    40% {
        transform: scale(1);
        opacity: 1;
    }
}

.message-time {
    font-size: 0.75rem;
    color: rgba(255, 255, 255, 0.7);
    display: block;
    margin-top: 5px;
}

.message-content p {
    margin: 0;
    line-height: 1.4;
}

.chat-messages::-webkit-scrollbar {
    width: 8px;
}

.chat-messages::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 10px;
}

.chat-messages::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 10px;
}

.chat-messages::-webkit-scrollbar-thumb:hover {
    background: #a1a1a1;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', chatCSS);