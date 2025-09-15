const express = require('express');
const router = express.Router();

// Chat session model (you would typically use MongoDB)
const chatSessions = new Map();

// Store chat message
router.post('/message', async (req, res) => {
    try {
        const { sessionId, message, timestamp } = req.body;
        
        if (!sessionId || !message) {
            return res.status(400).json({
                error: 'Session ID and message are required'
            });
        }
        
        // Get or create session
        if (!chatSessions.has(sessionId)) {
            chatSessions.set(sessionId, {
                sessionId,
                messages: [],
                startTime: new Date(),
                lastActivity: new Date()
            });
        }
        
        const session = chatSessions.get(sessionId);
        
        // Add message to session
        session.messages.push({
            type: 'user',
            content: message,
            timestamp: timestamp || new Date().toISOString()
        });
        
        session.lastActivity = new Date();
        
        // Process message and generate response
        const botResponse = await processUserMessage(message, session);
        
        // Add bot response to session
        session.messages.push({
            type: 'bot',
            content: botResponse,
            timestamp: new Date().toISOString()
        });
        
        res.json({
            success: true,
            response: botResponse,
            sessionId
        });
        
    } catch (error) {
        console.error('Chat message error:', error);
        res.status(500).json({
            error: 'Failed to process message'
        });
    }
});

// Get chat history
router.get('/history/:sessionId', async (req, res) => {
    try {
        const { sessionId } = req.params;
        
        const session = chatSessions.get(sessionId);
        
        if (!session) {
            return res.status(404).json({
                error: 'Session not found'
            });
        }
        
        res.json({
            sessionId,
            messages: session.messages,
            startTime: session.startTime,
            lastActivity: session.lastActivity
        });
        
    } catch (error) {
        console.error('Chat history error:', error);
        res.status(500).json({
            error: 'Failed to retrieve chat history'
        });
    }
});

// End chat session
router.post('/end-session', async (req, res) => {
    try {
        const { sessionId, feedback } = req.body;
        
        if (!sessionId) {
            return res.status(400).json({
                error: 'Session ID is required'
            });
        }
        
        const session = chatSessions.get(sessionId);
        
        if (session) {
            session.endTime = new Date();
            session.feedback = feedback;
            
            // In a real implementation, you might want to save this to a database
            // for analytics and improvement purposes
            
            // For now, we'll just keep it in memory for a while
            setTimeout(() => {
                chatSessions.delete(sessionId);
            }, 24 * 60 * 60 * 1000); // Delete after 24 hours
        }
        
        res.json({
            success: true,
            message: 'Session ended successfully'
        });
        
    } catch (error) {
        console.error('End session error:', error);
        res.status(500).json({
            error: 'Failed to end session'
        });
    }
});

// Crisis detection endpoint
router.post('/crisis-check', async (req, res) => {
    try {
        const { message, sessionId } = req.body;
        
        const crisisDetected = detectCrisisIndicators(message);
        
        if (crisisDetected.isCrisis) {
            // Log crisis detection for immediate attention
            console.log(`🚨 CRISIS DETECTED in session ${sessionId}:`, {
                message,
                riskLevel: crisisDetected.riskLevel,
                timestamp: new Date().toISOString()
            });
            
            // In a real implementation, you might:
            // - Alert counseling staff
            // - Send emergency notifications
            // - Create urgent appointment requests
        }
        
        res.json({
            isCrisis: crisisDetected.isCrisis,
            riskLevel: crisisDetected.riskLevel,
            recommendedActions: crisisDetected.recommendedActions
        });
        
    } catch (error) {
        console.error('Crisis check error:', error);
        res.status(500).json({
            error: 'Failed to perform crisis check'
        });
    }
});

// Helper function to process user messages
async function processUserMessage(message, session) {
    // This is a simplified version - in production you might integrate
    // with OpenAI, Google Dialogflow, or other AI services
    
    const lowerMessage = message.toLowerCase();
    
    // Crisis detection
    const crisisKeywords = [
        'suicide', 'kill myself', 'end it all', 'can\'t go on', 'want to die',
        'self harm', 'hurt myself', 'no point living', 'better off dead'
    ];
    
    if (crisisKeywords.some(keyword => lowerMessage.includes(keyword))) {
        return `I'm very concerned about what you're sharing. Your life has value and there are people who want to help you.

**Please reach out immediately:**
• Crisis Helpline: 1-800-CRISIS (available 24/7)
• Campus Counseling: ext. 2200
• Emergency Services: 911

Would you like me to help connect you with immediate professional support?`;
    }
    
    // Topic-based responses
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety')) {
        return `I understand you're dealing with anxiety. Here are some immediate techniques that can help:

• Try the 4-7-8 breathing technique: breathe in for 4, hold for 7, exhale for 8
• Use the 5-4-3-2-1 grounding method: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste
• Remember that anxiety is temporary and will pass

Would you like me to guide you through a breathing exercise?`;
    }
    
    if (lowerMessage.includes('depressed') || lowerMessage.includes('depression')) {
        return `I hear that you're struggling with difficult feelings. Depression can make everything feel overwhelming, but you're not alone:

• Try to maintain basic self-care (eating, sleeping, hygiene)
• Reach out to someone you trust
• Consider professional counseling - our campus has confidential services
• Remember that small steps count, and it's okay to take things one day at a time

You've taken a brave step by reaching out. Would you like information about counseling services?`;
    }
    
    if (lowerMessage.includes('stress') || lowerMessage.includes('exam') || lowerMessage.includes('academic')) {
        return `Academic stress is very common among students. Here are some strategies that can help:

• Break large tasks into smaller, manageable steps
• Use time management techniques like the Pomodoro method
• Take regular breaks and practice self-care
• Talk to professors if you're struggling - they often understand
• Remember that grades don't define your worth

What specific aspect of your academic life is causing the most stress?`;
    }
    
    // Greeting responses
    const greetings = ['hello', 'hi', 'hey'];
    if (greetings.some(greeting => lowerMessage.includes(greeting))) {
        return "Hello! I'm here to provide mental health support and coping strategies. Everything we discuss is completely confidential. What's on your mind today?";
    }
    
    // Thank you responses
    if (lowerMessage.includes('thank')) {
        return "You're very welcome! I'm here whenever you need support. Taking care of your mental health is important. Is there anything else you'd like to talk about?";
    }
    
    // Help requests
    if (lowerMessage.includes('help')) {
        return `I'm here to help! I can provide:

• Coping strategies for stress and anxiety
• Information about mental health resources
• Support for academic and personal challenges
• Guidance on when to seek professional help

What would be most helpful for you right now?`;
    }
    
    // Default supportive response
    const supportiveResponses = [
        "I'm here to listen and support you. Can you tell me more about what you're experiencing?",
        "Thank you for sharing that with me. How are you feeling about the situation?",
        "It sounds like you're going through something challenging. What kind of support would be most helpful?",
        "I appreciate you reaching out. What's been on your mind lately?"
    ];
    
    return supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)];
}

// Helper function to detect crisis indicators
function detectCrisisIndicators(message) {
    const lowerMessage = message.toLowerCase();
    
    const highRiskKeywords = [
        'suicide', 'kill myself', 'end it all', 'want to die', 'better off dead'
    ];
    
    const mediumRiskKeywords = [
        'self harm', 'hurt myself', 'can\'t go on', 'no point living', 'hopeless'
    ];
    
    const lowRiskKeywords = [
        'depressed', 'sad', 'overwhelmed', 'struggling', 'difficult'
    ];
    
    if (highRiskKeywords.some(keyword => lowerMessage.includes(keyword))) {
        return {
            isCrisis: true,
            riskLevel: 'high',
            recommendedActions: [
                'Immediate crisis intervention',
                'Contact emergency services if needed',
                'Connect with crisis counselor',
                'Safety planning'
            ]
        };
    }
    
    if (mediumRiskKeywords.some(keyword => lowerMessage.includes(keyword))) {
        return {
            isCrisis: true,
            riskLevel: 'medium',
            recommendedActions: [
                'Urgent counseling referral',
                'Risk assessment',
                'Safety check',
                'Follow-up contact'
            ]
        };
    }
    
    if (lowRiskKeywords.some(keyword => lowerMessage.includes(keyword))) {
        return {
            isCrisis: false,
            riskLevel: 'low',
            recommendedActions: [
                'Supportive counseling',
                'Coping strategies',
                'Resource information',
                'Regular check-ins'
            ]
        };
    }
    
    return {
        isCrisis: false,
        riskLevel: 'none',
        recommendedActions: [
            'General support',
            'Resource sharing',
            'Preventive strategies'
        ]
    };
}

module.exports = router;