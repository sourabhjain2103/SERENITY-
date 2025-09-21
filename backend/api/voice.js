const express = require('express');
const router = express.Router();

// Voice processing and enhanced NLP for mental health context
class VoiceProcessor {
    constructor() {
        this.emotionKeywords = {
            anxiety: ['anxious', 'worried', 'nervous', 'panic', 'scared', 'fear', 'stress', 'overwhelmed'],
            depression: ['sad', 'hopeless', 'empty', 'worthless', 'tired', 'exhausted', 'depressed', 'down'],
            anger: ['angry', 'mad', 'frustrated', 'annoyed', 'irritated', 'furious', 'upset'],
            calm: ['calm', 'peaceful', 'relaxed', 'serene', 'tranquil', 'centered'],
            happy: ['happy', 'joyful', 'excited', 'great', 'wonderful', 'amazing', 'good', 'better']
        };

        this.urgencyIndicators = {
            crisis: ['suicide', 'kill myself', 'end it all', 'want to die', 'self harm', 'hurt myself'],
            high: ['emergency', 'urgent', 'crisis', 'help me', 'immediate', 'now'],
            medium: ['soon', 'today', 'this week', 'need help'],
            low: ['eventually', 'when possible', 'sometime', 'general']
        };
    }

    analyzeEmotionalState(text) {
        const lowerText = text.toLowerCase();
        const emotions = {};
        let dominantEmotion = null;
        let maxScore = 0;

        // Score each emotion category
        for (const [emotion, keywords] of Object.entries(this.emotionKeywords)) {
            const score = keywords.reduce((acc, keyword) => {
                const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
                const matches = (lowerText.match(regex) || []).length;
                return acc + matches;
            }, 0);

            emotions[emotion] = score;
            if (score > maxScore) {
                maxScore = score;
                dominantEmotion = emotion;
            }
        }

        return {
            emotions,
            dominantEmotion,
            emotionalIntensity: maxScore > 0 ? Math.min(maxScore / 3, 1) : 0
        };
    }

    analyzeUrgency(text) {
        const lowerText = text.toLowerCase();
        
        for (const [level, indicators] of Object.entries(this.urgencyIndicators)) {
            for (const indicator of indicators) {
                if (lowerText.includes(indicator)) {
                    return {
                        level,
                        confidence: 0.8,
                        triggeredBy: indicator
                    };
                }
            }
        }

        return {
            level: 'low',
            confidence: 0.3,
            triggeredBy: null
        };
    }

    extractMentalHealthTopics(text) {
        const topics = {
            sleep: ['sleep', 'insomnia', 'tired', 'exhausted', 'rest', 'dreams', 'nightmares'],
            academic: ['study', 'exam', 'grades', 'college', 'school', 'university', 'test', 'assignment'],
            social: ['friends', 'family', 'relationship', 'lonely', 'isolated', 'social'],
            physical: ['exercise', 'health', 'body', 'eating', 'appetite', 'weight'],
            work: ['job', 'work', 'career', 'interview', 'boss', 'workplace', 'employment']
        };

        const detectedTopics = [];
        const lowerText = text.toLowerCase();

        for (const [topic, keywords] of Object.entries(topics)) {
            const matches = keywords.filter(keyword => lowerText.includes(keyword));
            if (matches.length > 0) {
                detectedTopics.push({
                    topic,
                    relevance: matches.length / keywords.length,
                    matchedKeywords: matches
                });
            }
        }

        return detectedTopics.sort((a, b) => b.relevance - a.relevance);
    }

    generateContextualResponse(analysis, text) {
        const { dominantEmotion, emotionalIntensity } = analysis.emotional;
        const urgency = analysis.urgency;
        const topics = analysis.topics;

        // Crisis response
        if (urgency.level === 'crisis') {
            return {
                response: `I'm very concerned about what you're going through. Your life has value and there are people who want to help you.

**Please reach out immediately:**
• Crisis Helpline: 1-800-CRISIS (available 24/7)
• Campus Counseling: ext. 2200
• Emergency Services: 911

You don't have to go through this alone. Would you like me to help you connect with immediate professional support?`,
                shouldEscalate: true,
                suggestedActions: ['crisis_protocol', 'immediate_help']
            };
        }

        // High anxiety/stress response
        if (dominantEmotion === 'anxiety' && emotionalIntensity > 0.6) {
            return {
                response: `I can sense you're feeling quite anxious right now. Let's work on some immediate coping strategies:

• **Breathing Exercise**: Try the 4-7-8 technique - inhale for 4, hold for 7, exhale for 8
• **Grounding**: Name 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, 1 you can taste
• **Progressive Muscle Relaxation**: Tense and release each muscle group starting from your toes

Would you like me to guide you through one of these exercises right now?`,
                shouldEscalate: false,
                suggestedActions: ['breathing_exercise', 'grounding_technique']
            };
        }

        // Depression support
        if (dominantEmotion === 'depression' && emotionalIntensity > 0.5) {
            return {
                response: `I hear that you're going through a difficult time. Depression can make everything feel overwhelming, but there are ways to cope:

• **Small Steps**: Focus on one small task at a time
• **Self-Care**: Basic needs like eating, sleeping, and hygiene are important
• **Connection**: Reach out to someone you trust
• **Professional Help**: Consider speaking with a counselor

Remember, seeking help is a sign of strength, not weakness. How long have you been feeling this way?`,
                shouldEscalate: emotionalIntensity > 0.8,
                suggestedActions: ['self_care_plan', 'counseling_referral']
            };
        }

        // Topic-specific responses
        if (topics.length > 0) {
            const primaryTopic = topics[0];
            
            switch (primaryTopic.topic) {
                case 'academic':
                    return {
                        response: `Academic stress is very common among students. Here are some strategies that can help:

• **Time Management**: Break large tasks into smaller, manageable chunks
• **Study Techniques**: Use active learning methods like summarizing and teaching others
• **Balance**: Schedule regular breaks and leisure activities
• **Support**: Utilize tutoring services, study groups, or academic advisors

What specific aspect of your academics is causing you the most stress?`,
                        shouldEscalate: false,
                        suggestedActions: ['study_tips', 'time_management']
                    };
                
                case 'sleep':
                    return {
                        response: `Sleep issues can significantly impact your mental health. Let's work on improving your sleep hygiene:

• **Consistent Schedule**: Go to bed and wake up at the same time daily
• **Sleep Environment**: Keep your room cool, dark, and quiet
• **Pre-Sleep Routine**: Avoid screens 1 hour before bed, try relaxation techniques
• **Limit Stimulants**: Reduce caffeine and avoid heavy meals before bedtime

How many hours of sleep are you currently getting each night?`,
                        shouldEscalate: false,
                        suggestedActions: ['sleep_hygiene', 'relaxation_techniques']
                    };
                
                case 'social':
                    return {
                        response: `Social connections are crucial for mental well-being. Here are some ways to build and maintain relationships:

• **Small Steps**: Start with brief interactions or join group activities
• **Active Listening**: Show genuine interest in others
• **Vulnerability**: Share your authentic self gradually
• **Quality over Quantity**: Focus on meaningful connections rather than many acquaintances

What kind of social support would be most helpful for you right now?`,
                        shouldEscalate: false,
                        suggestedActions: ['social_skills', 'peer_support']
                    };
            }
        }

        // General supportive response
        return {
            response: `Thank you for sharing with me. I'm here to listen and support you. It takes courage to reach out and discuss what's on your mind.

Every person's experience is unique, and your feelings are valid. Whether you're dealing with stress, anxiety, relationship issues, or just need someone to talk to, I'm here to help.

What would be most helpful for you right now - would you like to explore coping strategies, learn about resources available to you, or simply continue talking about what's on your mind?`,
            shouldEscalate: false,
            suggestedActions: ['active_listening', 'resource_sharing']
        };
    }

    processVoiceInput(text, context = {}) {
        const emotional = this.analyzeEmotionalState(text);
        const urgency = this.analyzeUrgency(text);
        const topics = this.extractMentalHealthTopics(text);

        const analysis = {
            emotional,
            urgency,
            topics,
            context
        };

        const responseData = this.generateContextualResponse(analysis, text);

        return {
            analysis,
            ...responseData,
            timestamp: new Date().toISOString(),
            confidence: this.calculateOverallConfidence(analysis)
        };
    }

    calculateOverallConfidence(analysis) {
        const emotionalConfidence = analysis.emotional.emotionalIntensity;
        const urgencyConfidence = analysis.urgency.confidence;
        const topicConfidence = analysis.topics.length > 0 ? analysis.topics[0].relevance : 0.3;

        return (emotionalConfidence + urgencyConfidence + topicConfidence) / 3;
    }
}

const voiceProcessor = new VoiceProcessor();

// Process voice input with enhanced NLP
router.post('/process', async (req, res) => {
    try {
        const { text, sessionId, context } = req.body;

        if (!text || text.trim().length === 0) {
            return res.status(400).json({
                error: 'Text input is required'
            });
        }

        const result = voiceProcessor.processVoiceInput(text, context);

        // Log for monitoring (remove in production with sensitive data)
        console.log(`Voice processing for session ${sessionId}:`, {
            dominantEmotion: result.analysis.emotional.dominantEmotion,
            urgencyLevel: result.analysis.urgency.level,
            topics: result.analysis.topics.map(t => t.topic),
            shouldEscalate: result.shouldEscalate
        });

        res.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error('Voice processing error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Unable to process voice input at this time'
        });
    }
});

// Get emotion analysis for text
router.post('/analyze-emotion', async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                error: 'Text input is required'
            });
        }

        const emotional = voiceProcessor.analyzeEmotionalState(text);
        
        res.json({
            success: true,
            data: emotional
        });

    } catch (error) {
        console.error('Emotion analysis error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Unable to analyze emotion at this time'
        });
    }
});

// Get voice synthesis settings for mental health context
router.get('/synthesis-settings', (req, res) => {
    const settings = {
        recommendedVoices: [
            'Microsoft Zira - English (United States)',
            'Google US English Female',
            'Alex',
            'Samantha'
        ],
        optimalSettings: {
            rate: 0.9, // Slightly slower for clarity and calmness
            pitch: 1.0, // Normal pitch for comfort
            volume: 0.8 // Not too loud to avoid startling
        },
        mentalHealthOptimized: true,
        supportedLanguages: ['en-US', 'en-GB', 'en-CA', 'en-AU']
    };

    res.json({
        success: true,
        data: settings
    });
});

// Check voice feature compatibility
router.get('/compatibility', (req, res) => {
    const userAgent = req.get('User-Agent') || '';
    
    const compatibility = {
        speechRecognition: {
            supported: true, // Client-side check is more accurate
            browsers: ['Chrome', 'Edge', 'Safari (limited)']
        },
        speechSynthesis: {
            supported: true,
            browsers: ['Chrome', 'Firefox', 'Edge', 'Safari']
        },
        recommendations: []
    };

    // Basic browser detection
    if (userAgent.includes('Chrome')) {
        compatibility.recommendations.push('Excellent support for all voice features');
    } else if (userAgent.includes('Firefox')) {
        compatibility.recommendations.push('Good synthesis support, limited recognition');
    } else if (userAgent.includes('Safari')) {
        compatibility.recommendations.push('Limited support, may have restrictions');
    } else {
        compatibility.recommendations.push('Voice features may be limited in this browser');
    }

    res.json({
        success: true,
        data: compatibility
    });
});

module.exports = router;