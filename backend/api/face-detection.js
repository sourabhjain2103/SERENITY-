const express = require('express');
const router = express.Router();
const multer = require('multer');

// Face analysis and emotion processing for mental health context
class FaceAnalysisProcessor {
    constructor() {
        this.emotionMappings = {
            // Map detected emotions to mental health indicators
            angry: { severity: 'high', category: 'negative', mentalHealthFlag: 'anger_management' },
            disgusted: { severity: 'medium', category: 'negative', mentalHealthFlag: 'emotional_distress' },
            fearful: { severity: 'high', category: 'negative', mentalHealthFlag: 'anxiety_indicator' },
            happy: { severity: 'low', category: 'positive', mentalHealthFlag: 'positive_mood' },
            neutral: { severity: 'low', category: 'neutral', mentalHealthFlag: 'stable_mood' },
            sad: { severity: 'high', category: 'negative', mentalHealthFlag: 'depression_indicator' },
            surprised: { severity: 'medium', category: 'neutral', mentalHealthFlag: 'arousal_response' }
        };
        
        this.riskAssessment = {
            patterns: {
                // Pattern recognition for mental health risk assessment
                depression_indicators: ['sad', 'neutral', 'fearful'],
                anxiety_indicators: ['fearful', 'surprised', 'angry'],
                emotional_volatility: ['angry', 'fearful', 'sad', 'surprised'],
                positive_indicators: ['happy', 'neutral']
            }
        };
    }

    analyzeFacialEmotions(faceData) {
        try {
            if (!faceData || !faceData.expressions) {
                return {
                    error: 'Invalid face data',
                    analysis: null
                };
            }

            const expressions = faceData.expressions;
            const emotions = [];
            let dominantEmotion = null;
            let maxConfidence = 0;

            // Process each detected emotion
            for (const [emotion, confidence] of Object.entries(expressions)) {
                if (confidence > 0.1) { // Threshold for meaningful detection
                    const mappedEmotion = this.emotionMappings[emotion] || {
                        severity: 'low',
                        category: 'neutral',
                        mentalHealthFlag: 'unknown'
                    };

                    emotions.push({
                        emotion,
                        confidence: parseFloat(confidence.toFixed(3)),
                        severity: mappedEmotion.severity,
                        category: mappedEmotion.category,
                        mentalHealthFlag: mappedEmotion.mentalHealthFlag
                    });

                    if (confidence > maxConfidence) {
                        maxConfidence = confidence;
                        dominantEmotion = emotion;
                    }
                }
            }

            return {
                emotions: emotions.sort((a, b) => b.confidence - a.confidence),
                dominantEmotion: {
                    emotion: dominantEmotion,
                    confidence: maxConfidence,
                    ...this.emotionMappings[dominantEmotion]
                },
                overallMood: this.calculateOverallMood(emotions),
                riskAssessment: this.assessMentalHealthRisk(emotions),
                timestamp: new Date().toISOString()
            };
        } catch (error) {
            console.error('Face emotion analysis error:', error);
            return {
                error: 'Analysis failed',
                analysis: null
            };
        }
    }

    calculateOverallMood(emotions) {
        if (emotions.length === 0) {
            return { mood: 'neutral', confidence: 0, description: 'No emotions detected' };
        }

        let positiveScore = 0;
        let negativeScore = 0;
        let neutralScore = 0;

        emotions.forEach(emotion => {
            const weight = emotion.confidence;
            switch (emotion.category) {
                case 'positive':
                    positiveScore += weight;
                    break;
                case 'negative':
                    negativeScore += weight;
                    break;
                case 'neutral':
                    neutralScore += weight;
                    break;
            }
        });

        const totalScore = positiveScore + negativeScore + neutralScore;
        
        if (totalScore === 0) {
            return { mood: 'neutral', confidence: 0, description: 'Inconclusive mood analysis' };
        }

        const positiveRatio = positiveScore / totalScore;
        const negativeRatio = negativeScore / totalScore;
        const neutralRatio = neutralScore / totalScore;

        let mood, confidence, description;

        if (positiveRatio > negativeRatio && positiveRatio > neutralRatio) {
            mood = 'positive';
            confidence = positiveRatio;
            description = 'Overall positive emotional state detected';
        } else if (negativeRatio > positiveRatio && negativeRatio > neutralRatio) {
            mood = 'negative';
            confidence = negativeRatio;
            description = 'Overall negative emotional state detected';
        } else {
            mood = 'neutral';
            confidence = neutralRatio;
            description = 'Balanced or neutral emotional state';
        }

        return {
            mood,
            confidence: parseFloat(confidence.toFixed(3)),
            description,
            breakdown: {
                positive: parseFloat(positiveRatio.toFixed(3)),
                negative: parseFloat(negativeRatio.toFixed(3)),
                neutral: parseFloat(neutralRatio.toFixed(3))
            }
        };
    }

    assessMentalHealthRisk(emotions) {
        const emotionsList = emotions.map(e => e.emotion);
        const riskFactors = [];
        let overallRisk = 'low';
        let riskScore = 0;

        // Check for depression indicators
        const depressionMatches = this.riskAssessment.patterns.depression_indicators
            .filter(indicator => emotionsList.includes(indicator));
        if (depressionMatches.length >= 2) {
            riskFactors.push({
                type: 'depression_risk',
                severity: 'medium',
                indicators: depressionMatches,
                recommendation: 'Consider depression screening assessment'
            });
            riskScore += 2;
        }

        // Check for anxiety indicators
        const anxietyMatches = this.riskAssessment.patterns.anxiety_indicators
            .filter(indicator => emotionsList.includes(indicator));
        if (anxietyMatches.length >= 2) {
            riskFactors.push({
                type: 'anxiety_risk',
                severity: 'medium',
                indicators: anxietyMatches,
                recommendation: 'Consider anxiety screening assessment'
            });
            riskScore += 2;
        }

        // Check for emotional volatility
        const volatilityMatches = this.riskAssessment.patterns.emotional_volatility
            .filter(indicator => emotionsList.includes(indicator));
        if (volatilityMatches.length >= 3) {
            riskFactors.push({
                type: 'emotional_volatility',
                severity: 'high',
                indicators: volatilityMatches,
                recommendation: 'Consider professional counseling for emotional regulation'
            });
            riskScore += 3;
        }

        // Determine overall risk level
        if (riskScore >= 5) {
            overallRisk = 'high';
        } else if (riskScore >= 3) {
            overallRisk = 'medium';
        }

        return {
            overallRisk,
            riskScore,
            riskFactors,
            recommendations: this.generateMentalHealthRecommendations(riskFactors, overallRisk),
            needsImmediateAttention: riskScore >= 5
        };
    }

    generateMentalHealthRecommendations(riskFactors, overallRisk) {
        const recommendations = [];

        if (overallRisk === 'high') {
            recommendations.push({
                priority: 'immediate',
                action: 'Consider speaking with a mental health professional',
                description: 'Multiple emotional indicators suggest you might benefit from professional support'
            });
        }

        if (riskFactors.some(rf => rf.type === 'depression_risk')) {
            recommendations.push({
                priority: 'high',
                action: 'Take a depression screening assessment',
                description: 'Your facial expressions suggest possible depression symptoms'
            });
        }

        if (riskFactors.some(rf => rf.type === 'anxiety_risk')) {
            recommendations.push({
                priority: 'high',
                action: 'Explore anxiety coping strategies',
                description: 'Consider breathing exercises, mindfulness, or anxiety management techniques'
            });
        }

        if (riskFactors.some(rf => rf.type === 'emotional_volatility')) {
            recommendations.push({
                priority: 'medium',
                action: 'Practice emotional regulation techniques',
                description: 'Consider mindfulness, journaling, or emotional awareness exercises'
            });
        }

        // Always include general wellness recommendations
        recommendations.push({
            priority: 'general',
            action: 'Maintain regular self-care practices',
            description: 'Continue with healthy sleep, exercise, and social connection habits'
        });

        return recommendations;
    }

    processLandmarks(landmarks) {
        // Process facial landmarks for additional insights
        if (!landmarks || landmarks.length === 0) {
            return null;
        }

        // Calculate facial symmetry (can indicate stress or neurological factors)
        const leftEyebrow = landmarks.slice(17, 22);
        const rightEyebrow = landmarks.slice(22, 27);
        const mouth = landmarks.slice(48, 68);

        // Basic symmetry analysis
        const symmetryScore = this.calculateFacialSymmetry(leftEyebrow, rightEyebrow);
        
        // Mouth tension analysis (can indicate stress/anxiety)
        const mouthTension = this.analyzeMouthTension(mouth);

        return {
            symmetryScore: parseFloat(symmetryScore.toFixed(3)),
            mouthTension: parseFloat(mouthTension.toFixed(3)),
            landmarksCount: landmarks.length,
            quality: landmarks.length >= 68 ? 'good' : 'partial'
        };
    }

    calculateFacialSymmetry(leftFeatures, rightFeatures) {
        if (!leftFeatures || !rightFeatures || leftFeatures.length !== rightFeatures.length) {
            return 0.5; // Default symmetry score
        }

        let totalDistance = 0;
        for (let i = 0; i < leftFeatures.length; i++) {
            const leftPoint = leftFeatures[i];
            const rightPoint = rightFeatures[i];
            
            // Calculate distance from center line
            const centerX = (leftPoint.x + rightPoint.x) / 2;
            const leftDistance = Math.abs(leftPoint.x - centerX);
            const rightDistance = Math.abs(rightPoint.x - centerX);
            
            totalDistance += Math.abs(leftDistance - rightDistance);
        }

        // Normalize to 0-1 scale (1 = perfect symmetry)
        const avgDistance = totalDistance / leftFeatures.length;
        return Math.max(0, 1 - (avgDistance / 50)); // Assuming max reasonable distance is 50 pixels
    }

    analyzeMouthTension(mouthPoints) {
        if (!mouthPoints || mouthPoints.length < 12) {
            return 0.5; // Default tension score
        }

        // Calculate mouth width vs height ratio (tighter mouth = higher tension)
        const leftCorner = mouthPoints[0];
        const rightCorner = mouthPoints[6];
        const topLip = mouthPoints[3];
        const bottomLip = mouthPoints[9];

        const mouthWidth = Math.abs(rightCorner.x - leftCorner.x);
        const mouthHeight = Math.abs(bottomLip.y - topLip.y);

        // Normal mouth ratio is approximately 3:1 width to height
        const ratio = mouthWidth / mouthHeight;
        const normalRatio = 3.0;
        
        // Higher ratio indicates tighter mouth (more tension)
        const tensionScore = Math.min(1, Math.abs(ratio - normalRatio) / normalRatio);
        
        return tensionScore;
    }
}

const faceAnalysisProcessor = new FaceAnalysisProcessor();

// Configure multer for image uploads
const storage = multer.memoryStorage();
const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed'), false);
        }
    }
});

// Process face data from client-side face-api.js
router.post('/analyze', async (req, res) => {
    try {
        const { faceData, sessionId, context } = req.body;

        if (!faceData) {
            return res.status(400).json({
                error: 'Face data is required',
                success: false
            });
        }

        const analysis = faceAnalysisProcessor.analyzeFacialEmotions(faceData);
        
        if (analysis.error) {
            return res.status(400).json({
                error: analysis.error,
                success: false
            });
        }

        // Log for monitoring (remove sensitive data in production)
        console.log(`Face analysis for session ${sessionId}:`, {
            dominantEmotion: analysis.dominantEmotion.emotion,
            overallMood: analysis.overallMood.mood,
            riskLevel: analysis.riskAssessment.overallRisk,
            timestamp: analysis.timestamp
        });

        res.json({
            success: true,
            analysis: analysis,
            sessionId: sessionId
        });

    } catch (error) {
        console.error('Face analysis error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Unable to process face analysis at this time',
            success: false
        });
    }
});

// Process facial landmarks analysis
router.post('/landmarks', async (req, res) => {
    try {
        const { landmarks, sessionId } = req.body;

        if (!landmarks) {
            return res.status(400).json({
                error: 'Facial landmarks data is required',
                success: false
            });
        }

        const landmarkAnalysis = faceAnalysisProcessor.processLandmarks(landmarks);

        res.json({
            success: true,
            landmarkAnalysis: landmarkAnalysis,
            sessionId: sessionId
        });

    } catch (error) {
        console.error('Landmark analysis error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Unable to process landmark analysis at this time',
            success: false
        });
    }
});

// Upload and analyze image file
router.post('/analyze-image', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                error: 'Image file is required',
                success: false
            });
        }

        // Convert buffer to base64 for client-side processing
        const imageBase64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

        res.json({
            success: true,
            imageData: imageBase64,
            message: 'Image uploaded successfully. Use client-side face-api.js to analyze.',
            originalSize: req.file.size,
            mimeType: req.file.mimetype
        });

    } catch (error) {
        console.error('Image processing error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Unable to process image at this time',
            success: false
        });
    }
});

// Get mental health recommendations based on face analysis history
router.post('/recommendations', async (req, res) => {
    try {
        const { analysisHistory, sessionId } = req.body;

        if (!analysisHistory || !Array.isArray(analysisHistory)) {
            return res.status(400).json({
                error: 'Analysis history is required',
                success: false
            });
        }

        // Aggregate analysis over time
        const emotionTrends = {};
        const riskTrends = [];
        
        analysisHistory.forEach(analysis => {
            if (analysis.dominantEmotion) {
                const emotion = analysis.dominantEmotion.emotion;
                emotionTrends[emotion] = (emotionTrends[emotion] || 0) + 1;
            }
            
            if (analysis.riskAssessment) {
                riskTrends.push(analysis.riskAssessment.overallRisk);
            }
        });

        // Generate trend-based recommendations
        const trendRecommendations = [];
        
        // Check for persistent negative emotions
        const negativeEmotions = ['sad', 'angry', 'fearful'];
        const persistentNegative = negativeEmotions.filter(emotion => 
            emotionTrends[emotion] >= analysisHistory.length * 0.4
        );

        if (persistentNegative.length > 0) {
            trendRecommendations.push({
                type: 'persistent_negative_emotions',
                severity: 'high',
                message: `Consistent ${persistentNegative.join(', ')} emotions detected over time`,
                recommendations: [
                    'Consider professional counseling',
                    'Practice daily mood regulation techniques',
                    'Engage in regular physical activity',
                    'Maintain social connections'
                ]
            });
        }

        // Check for increasing risk levels
        const recentRisks = riskTrends.slice(-5); // Last 5 analyses
        const highRiskCount = recentRisks.filter(risk => risk === 'high').length;
        
        if (highRiskCount >= 3) {
            trendRecommendations.push({
                type: 'escalating_risk',
                severity: 'critical',
                message: 'Emotional distress indicators have been increasing',
                recommendations: [
                    'Seek immediate professional mental health support',
                    'Contact campus counseling services',
                    'Consider crisis support if feeling overwhelmed',
                    'Reach out to trusted friends or family'
                ]
            });
        }

        res.json({
            success: true,
            trendAnalysis: {
                emotionTrends,
                riskTrends,
                analysisCount: analysisHistory.length
            },
            recommendations: trendRecommendations,
            sessionId: sessionId
        });

    } catch (error) {
        console.error('Recommendations error:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: 'Unable to generate recommendations at this time',
            success: false
        });
    }
});

// Get face detection system status
router.get('/status', (req, res) => {
    res.json({
        success: true,
        status: 'operational',
        features: {
            emotionDetection: true,
            landmarkAnalysis: true,
            imageProcessing: true,
            riskAssessment: true,
            trendAnalysis: true
        },
        supportedEmotions: Object.keys(faceAnalysisProcessor.emotionMappings),
        privacyNote: 'All face processing is done client-side for privacy protection'
    });
});

module.exports = router;