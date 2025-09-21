// Face Detection and Emotion Analysis for Mental Health Platform
// Uses face-api.js for client-side processing to protect privacy

class FaceDetectionSystem {
    constructor() {
        this.isInitialized = false;
        this.isDetecting = false;
        this.video = null;
        this.canvas = null;
        this.stream = null;
        this.detectionInterval = null;
        this.analysisHistory = [];
        this.sessionId = this.generateSessionId();
        this.privacyMode = true; // Always prioritize privacy
        
        // Face detection settings
        this.detectionOptions = {
            withLandmarks: true,
            withExpressions: true,
            withDescriptors: false // Disable for privacy
        };
        
        // Analysis settings
        this.analysisInterval = 3000; // Analyze every 3 seconds
        this.maxHistoryLength = 50; // Keep last 50 analyses
        this.confidenceThreshold = 0.5;
        
        this.init();
    }

    async init() {
        try {
            // Load face-api.js models (these would be loaded from CDN or local files)
            await this.loadModels();
            this.isInitialized = true;
            console.log('Face detection system initialized');
        } catch (error) {
            console.error('Failed to initialize face detection:', error);
            this.showError('Face detection could not be initialized. Some features may be limited.');
        }
    }

    async loadModels() {
        // In a real implementation, these would load from your models directory
        // For now, we'll simulate the loading process
        
        const modelPath = '/models/'; // Path to face-api.js models
        
        try {
            // These would normally be:
            // await faceapi.nets.tinyFaceDetector.loadFromUri(modelPath);
            // await faceapi.nets.faceLandmark68Net.loadFromUri(modelPath);
            // await faceapi.nets.faceExpressionNet.loadFromUri(modelPath);
            
            // Simulate loading delay
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            console.log('Face detection models loaded successfully');
        } catch (error) {
            throw new Error('Failed to load face detection models: ' + error.message);
        }
    }

    generateSessionId() {
        return 'face_session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    async startDetection() {
        if (!this.isInitialized) {
            this.showError('Face detection system not initialized');
            return false;
        }

        if (this.isDetecting) {
            this.showMessage('Face detection is already running');
            return true;
        }

        try {
            // Request camera permissions
            await this.setupCamera();
            
            // Start detection loop
            this.startDetectionLoop();
            this.isDetecting = true;
            
            this.showMessage('Face detection started - your privacy is protected with client-side processing');
            return true;
        } catch (error) {
            console.error('Failed to start face detection:', error);
            this.showError('Could not access camera. Please check permissions.');
            return false;
        }
    }

    async setupCamera() {
        const constraints = {
            video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                facingMode: 'user'
            },
            audio: false
        };

        try {
            this.stream = await navigator.mediaDevices.getUserMedia(constraints);
            
            // Create video element if it doesn't exist
            if (!this.video) {
                this.video = document.createElement('video');
                this.video.id = 'faceDetectionVideo';
                this.video.autoplay = true;
                this.video.muted = true;
                this.video.playsInline = true;
            }
            
            this.video.srcObject = this.stream;
            
            // Create canvas for visualization
            if (!this.canvas) {
                this.canvas = document.createElement('canvas');
                this.canvas.id = 'faceDetectionCanvas';
            }

            return new Promise((resolve) => {
                this.video.onloadedmetadata = () => {
                    resolve();
                };
            });
        } catch (error) {
            throw new Error('Camera access denied or not available');
        }
    }

    startDetectionLoop() {
        this.detectionInterval = setInterval(async () => {
            if (this.video && this.video.readyState === 4) {
                await this.detectAndAnalyze();
            }
        }, this.analysisInterval);
    }

    async detectAndAnalyze() {
        try {
            // In real implementation, this would use face-api.js:
            // const detections = await faceapi.detectAllFaces(this.video, new faceapi.TinyFaceDetectorOptions())
            //     .withFaceLandmarks()
            //     .withFaceExpressions();

            // For demonstration, we'll simulate the detection
            const mockDetection = this.generateMockDetection();
            
            if (mockDetection && mockDetection.expressions) {
                // Process the detection client-side
                const analysis = this.processDetection(mockDetection);
                
                // Store in local history (privacy-first approach)
                this.storeAnalysis(analysis);
                
                // Send processed data to backend (no raw face data)
                await this.sendAnalysisToBackend(analysis);
                
                // Update UI
                this.updateFaceDetectionUI(analysis);
                
                // Integration with existing mental health systems
                this.integrateWithMentalHealthSystems(analysis);
            }
        } catch (error) {
            console.error('Detection analysis error:', error);
        }
    }

    generateMockDetection() {
        // Simulate face-api.js detection results for demonstration
        // In real implementation, this would come from actual face detection
        
        const emotions = ['angry', 'disgusted', 'fearful', 'happy', 'neutral', 'sad', 'surprised'];
        const expressions = {};
        
        // Generate realistic emotion distributions
        let remainingProbability = 1.0;
        emotions.forEach((emotion, index) => {
            if (index === emotions.length - 1) {
                expressions[emotion] = remainingProbability;
            } else {
                const value = Math.random() * remainingProbability * 0.5;
                expressions[emotion] = value;
                remainingProbability -= value;
            }
        });

        // Simulate landmark points (simplified)
        const landmarks = [];
        for (let i = 0; i < 68; i++) {
            landmarks.push({
                x: 100 + Math.random() * 400,
                y: 100 + Math.random() * 300
            });
        }

        return {
            expressions,
            landmarks,
            confidence: 0.7 + Math.random() * 0.3
        };
    }

    processDetection(detection) {
        const analysis = {
            timestamp: new Date().toISOString(),
            sessionId: this.sessionId,
            confidence: detection.confidence,
            emotions: [],
            dominantEmotion: null,
            landmarkAnalysis: null,
            privacy: {
                clientSideProcessing: true,
                noRawDataStored: true,
                encrypted: false // Set to true when implementing encryption
            }
        };

        // Process emotions
        const expressions = detection.expressions;
        let maxConfidence = 0;
        let dominantEmotion = null;

        for (const [emotion, confidence] of Object.entries(expressions)) {
            if (confidence > 0.1) {
                analysis.emotions.push({
                    emotion,
                    confidence: parseFloat(confidence.toFixed(3))
                });

                if (confidence > maxConfidence) {
                    maxConfidence = confidence;
                    dominantEmotion = emotion;
                }
            }
        }

        analysis.dominantEmotion = {
            emotion: dominantEmotion,
            confidence: maxConfidence
        };

        // Process landmarks (privacy-aware)
        if (detection.landmarks && this.privacyMode) {
            // Only extract high-level features, not exact coordinates
            analysis.landmarkAnalysis = {
                quality: detection.landmarks.length >= 60 ? 'good' : 'partial',
                symmetryScore: this.calculateBasicSymmetry(detection.landmarks),
                tensionIndicators: this.analyzeTensionFromLandmarks(detection.landmarks)
            };
        }

        return analysis;
    }

    calculateBasicSymmetry(landmarks) {
        // Simplified symmetry calculation that doesn't store exact coordinates
        if (!landmarks || landmarks.length < 20) return 0.5;
        
        // Calculate general left-right balance
        let leftSum = 0, rightSum = 0;
        const midpoint = 320; // Assume standard video width

        landmarks.forEach(point => {
            if (point.x < midpoint) leftSum++;
            else rightSum++;
        });

        const balance = Math.min(leftSum, rightSum) / Math.max(leftSum, rightSum);
        return parseFloat(balance.toFixed(3));
    }

    analyzeTensionFromLandmarks(landmarks) {
        // Simplified tension analysis without storing coordinates
        if (!landmarks || landmarks.length < 50) return { overall: 0.3, areas: [] };

        // Simulate tension analysis based on landmark distribution
        const tensionScore = 0.2 + Math.random() * 0.6;
        
        return {
            overall: parseFloat(tensionScore.toFixed(3)),
            areas: ['mouth', 'eyebrows'].filter(() => Math.random() > 0.5)
        };
    }

    storeAnalysis(analysis) {
        // Store locally with privacy protection
        this.analysisHistory.push(analysis);
        
        // Limit history size for privacy
        if (this.analysisHistory.length > this.maxHistoryLength) {
            this.analysisHistory.shift();
        }

        // Store in localStorage with encryption (simplified)
        try {
            const encryptedData = this.encryptData(analysis);
            const storageKey = `face_analysis_${this.sessionId}`;
            const existingData = JSON.parse(localStorage.getItem(storageKey) || '[]');
            existingData.push(encryptedData);
            
            // Limit storage size
            if (existingData.length > this.maxHistoryLength) {
                existingData.shift();
            }
            
            localStorage.setItem(storageKey, JSON.stringify(existingData));
        } catch (error) {
            console.warn('Failed to store analysis locally:', error);
        }
    }

    encryptData(data) {
        // Simplified encryption for demonstration
        // In production, use proper encryption libraries
        const jsonString = JSON.stringify(data);
        return btoa(jsonString); // Base64 encoding as placeholder
    }

    decryptData(encryptedData) {
        // Simplified decryption for demonstration
        try {
            const jsonString = atob(encryptedData);
            return JSON.parse(jsonString);
        } catch (error) {
            console.error('Decryption failed:', error);
            return null;
        }
    }

    async sendAnalysisToBackend(analysis) {
        try {
            // Only send processed analysis, never raw face data
            const payload = {
                faceData: {
                    expressions: {}
                },
                sessionId: this.sessionId,
                context: {
                    timestamp: analysis.timestamp,
                    privacyProtected: true
                }
            };

            // Convert our analysis back to the format expected by backend
            analysis.emotions.forEach(emotion => {
                payload.faceData.expressions[emotion.emotion] = emotion.confidence;
            });

            const response = await fetch('/api/face-detection/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`Backend analysis failed: ${response.status}`);
            }

            const result = await response.json();
            
            if (result.success) {
                // Store backend insights
                analysis.backendInsights = result.analysis;
            }

        } catch (error) {
            console.warn('Backend analysis failed:', error);
            // Continue with client-side only analysis
        }
    }

    updateFaceDetectionUI(analysis) {
        // Update the face detection UI elements
        this.updateEmotionDisplay(analysis);
        this.updateMoodIndicator(analysis);
        this.updateRecommendations(analysis);
    }

    updateEmotionDisplay(analysis) {
        const emotionContainer = document.getElementById('currentEmotions');
        if (!emotionContainer) return;

        const emotionHTML = analysis.emotions.map(emotion => `
            <div class="emotion-item ${emotion.emotion === analysis.dominantEmotion.emotion ? 'dominant' : ''}">
                <span class="emotion-name">${this.capitalizeFirst(emotion.emotion)}</span>
                <div class="emotion-bar">
                    <div class="emotion-fill" style="width: ${emotion.confidence * 100}%"></div>
                </div>
                <span class="emotion-confidence">${Math.round(emotion.confidence * 100)}%</span>
            </div>
        `).join('');

        emotionContainer.innerHTML = emotionHTML;
    }

    updateMoodIndicator(analysis) {
        const moodIndicator = document.getElementById('moodIndicator');
        if (!moodIndicator) return;

        const moodData = this.calculateMoodFromEmotions(analysis.emotions);
        
        moodIndicator.className = `mood-indicator ${moodData.category}`;
        moodIndicator.innerHTML = `
            <div class="mood-icon">${this.getMoodIcon(moodData.category)}</div>
            <div class="mood-text">${moodData.description}</div>
            <div class="mood-confidence">${Math.round(moodData.confidence * 100)}% confidence</div>
        `;
    }

    calculateMoodFromEmotions(emotions) {
        const positiveEmotions = ['happy'];
        const negativeEmotions = ['sad', 'angry', 'fearful', 'disgusted'];
        const neutralEmotions = ['neutral', 'surprised'];

        let positiveScore = 0;
        let negativeScore = 0;
        let neutralScore = 0;

        emotions.forEach(emotion => {
            const confidence = emotion.confidence;
            if (positiveEmotions.includes(emotion.emotion)) {
                positiveScore += confidence;
            } else if (negativeEmotions.includes(emotion.emotion)) {
                negativeScore += confidence;
            } else {
                neutralScore += confidence;
            }
        });

        const totalScore = positiveScore + negativeScore + neutralScore;
        if (totalScore === 0) {
            return { category: 'neutral', description: 'Neutral', confidence: 0 };
        }

        const positiveRatio = positiveScore / totalScore;
        const negativeRatio = negativeScore / totalScore;

        if (positiveRatio > negativeRatio && positiveRatio > 0.4) {
            return { 
                category: 'positive', 
                description: 'Positive mood detected', 
                confidence: positiveRatio 
            };
        } else if (negativeRatio > positiveRatio && negativeRatio > 0.4) {
            return { 
                category: 'negative', 
                description: 'Negative emotions detected', 
                confidence: negativeRatio 
            };
        } else {
            return { 
                category: 'neutral', 
                description: 'Balanced emotional state', 
                confidence: Math.max(positiveRatio, negativeRatio) 
            };
        }
    }

    getMoodIcon(category) {
        const icons = {
            positive: '😊',
            negative: '😔',
            neutral: '😐'
        };
        return icons[category] || '😐';
    }

    updateRecommendations(analysis) {
        const recommendationsContainer = document.getElementById('faceAnalysisRecommendations');
        if (!recommendationsContainer) return;

        const recommendations = this.generateRecommendations(analysis);
        
        const recommendationsHTML = recommendations.map(rec => `
            <div class="recommendation-item ${rec.priority}">
                <div class="recommendation-icon">${rec.icon}</div>
                <div class="recommendation-content">
                    <h4>${rec.title}</h4>
                    <p>${rec.description}</p>
                    ${rec.action ? `<button class="btn secondary small" onclick="${rec.action}">${rec.actionText}</button>` : ''}
                </div>
            </div>
        `).join('');

        recommendationsContainer.innerHTML = recommendationsHTML;
    }

    generateRecommendations(analysis) {
        const recommendations = [];
        const dominantEmotion = analysis.dominantEmotion.emotion;

        if (dominantEmotion === 'sad' && analysis.dominantEmotion.confidence > 0.6) {
            recommendations.push({
                priority: 'high',
                icon: '💙',
                title: 'Sadness Detected',
                description: 'Your expressions suggest you might be feeling down. Consider reaching out for support.',
                action: 'startScreening("phq9")',
                actionText: 'Take Depression Screening'
            });
        }

        if (dominantEmotion === 'fearful' && analysis.dominantEmotion.confidence > 0.5) {
            recommendations.push({
                priority: 'high',
                icon: '🌿',
                title: 'Anxiety Indicators',
                description: 'Facial expressions suggest anxiety. Try some breathing exercises or relaxation techniques.',
                action: 'showBreathingExercise()',
                actionText: 'Start Breathing Exercise'
            });
        }

        if (dominantEmotion === 'angry' && analysis.dominantEmotion.confidence > 0.5) {
            recommendations.push({
                priority: 'medium',
                icon: '🧘‍♀️',
                title: 'Stress Management',
                description: 'Consider stress management techniques to help regulate emotions.',
                action: 'scrollToSection("resources")',
                actionText: 'View Stress Resources'
            });
        }

        if (dominantEmotion === 'happy') {
            recommendations.push({
                priority: 'low',
                icon: '✨',
                title: 'Positive Mood',
                description: 'Great to see positive emotions! Keep up the good self-care habits.',
                action: null,
                actionText: null
            });
        }

        // Always include general wellness recommendation
        recommendations.push({
            priority: 'general',
            icon: '🌱',
            title: 'Mental Wellness',
            description: 'Regular self-assessment and professional support are important for mental health.',
            action: 'scrollToSection("appointments")',
            actionText: 'Schedule Counseling'
        });

        return recommendations;
    }

    integrateWithMentalHealthSystems(analysis) {
        // Integration with existing chat system
        if (window.chatBot && analysis.dominantEmotion.confidence > 0.6) {
            const emotion = analysis.dominantEmotion.emotion;
            
            // Add contextual information to chat
            const emotionalContext = {
                detectedEmotion: emotion,
                confidence: analysis.dominantEmotion.confidence,
                timestamp: analysis.timestamp,
                source: 'face_detection'
            };

            // Enhance chat responses with facial emotion context
            if (window.chatBot.addEmotionalContext) {
                window.chatBot.addEmotionalContext(emotionalContext);
            }
        }

        // Integration with screening tools
        if (analysis.backendInsights && analysis.backendInsights.riskAssessment.needsImmediateAttention) {
            this.showUrgentCareModal();
        }

        // Integration with voice analysis
        if (window.voiceAssistant) {
            window.voiceAssistant.updateEmotionalContext(analysis);
        }
    }

    showUrgentCareModal() {
        const modalContent = `
            <div class="urgent-care-modal">
                <div class="modal-icon">🚨</div>
                <h2>Immediate Support Available</h2>
                <p>Based on your emotional expressions, you might benefit from immediate professional support.</p>
                <div class="urgent-actions">
                    <button class="btn primary" onclick="showHelplines()">Crisis Resources</button>
                    <button class="btn secondary" onclick="scrollToSection('appointments'); closeModal();">Schedule Counseling</button>
                    <button class="btn secondary" onclick="closeModal()">Not Now</button>
                </div>
                <p class="privacy-note">Your privacy is protected - this analysis is based on anonymous facial expression patterns.</p>
            </div>
        `;
        
        if (window.openModal) {
            window.openModal(modalContent);
        }
    }

    stopDetection() {
        this.isDetecting = false;
        
        if (this.detectionInterval) {
            clearInterval(this.detectionInterval);
            this.detectionInterval = null;
        }

        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }

        if (this.video) {
            this.video.srcObject = null;
        }

        this.showMessage('Face detection stopped');
    }

    toggleDetection() {
        if (this.isDetecting) {
            this.stopDetection();
        } else {
            this.startDetection();
        }
    }

    getAnalysisHistory() {
        return this.analysisHistory;
    }

    clearAnalysisHistory() {
        this.analysisHistory = [];
        
        // Clear localStorage
        try {
            const storageKey = `face_analysis_${this.sessionId}`;
            localStorage.removeItem(storageKey);
        } catch (error) {
            console.warn('Failed to clear stored analysis:', error);
        }

        this.showMessage('Analysis history cleared');
    }

    exportAnalysisData() {
        if (this.analysisHistory.length === 0) {
            this.showMessage('No analysis data to export');
            return;
        }

        // Create privacy-safe export
        const exportData = {
            sessionId: this.sessionId,
            exportDate: new Date().toISOString(),
            dataCount: this.analysisHistory.length,
            summary: this.generateAnalysisSummary(),
            privacyNote: 'This data contains only aggregated emotional analysis, no facial images or coordinates'
        };

        // Download as JSON file
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `emotion_analysis_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    generateAnalysisSummary() {
        if (this.analysisHistory.length === 0) return {};

        const emotionCounts = {};
        const moodTrends = [];
        let totalConfidence = 0;

        this.analysisHistory.forEach(analysis => {
            const emotion = analysis.dominantEmotion.emotion;
            emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
            totalConfidence += analysis.dominantEmotion.confidence;
            
            const mood = this.calculateMoodFromEmotions(analysis.emotions);
            moodTrends.push(mood.category);
        });

        return {
            dominantEmotions: emotionCounts,
            averageConfidence: (totalConfidence / this.analysisHistory.length).toFixed(3),
            moodTrends: {
                positive: moodTrends.filter(m => m === 'positive').length,
                negative: moodTrends.filter(m => m === 'negative').length,
                neutral: moodTrends.filter(m => m === 'neutral').length
            },
            analysisSpan: {
                start: this.analysisHistory[0].timestamp,
                end: this.analysisHistory[this.analysisHistory.length - 1].timestamp
            }
        };
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }

    showMessage(message) {
        if (window.showAlert) {
            window.showAlert(message, 'info');
        } else {
            console.log('Face Detection:', message);
        }
    }

    showError(message) {
        if (window.showAlert) {
            window.showAlert(message, 'error');
        } else {
            console.error('Face Detection Error:', message);
        }
    }
}

// Global instance
let faceDetectionSystem = null;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Check browser compatibility
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.warn('Face detection not supported: Camera access not available');
        return;
    }

    // Initialize face detection system
    faceDetectionSystem = new FaceDetectionSystem();
    
    // Make it globally accessible
    window.faceDetectionSystem = faceDetectionSystem;
    
    // Setup UI event listeners
    setupFaceDetectionUI();
});

function setupFaceDetectionUI() {
    // Start/Stop button
    const toggleButton = document.getElementById('toggleFaceDetection');
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            if (faceDetectionSystem) {
                faceDetectionSystem.toggleDetection();
                
                // Update button text
                const isDetecting = faceDetectionSystem.isDetecting;
                toggleButton.textContent = isDetecting ? 'Stop Face Analysis' : 'Start Face Analysis';
                toggleButton.className = `btn ${isDetecting ? 'danger' : 'primary'}`;
            }
        });
    }

    // Clear history button
    const clearButton = document.getElementById('clearFaceHistory');
    if (clearButton) {
        clearButton.addEventListener('click', () => {
            if (faceDetectionSystem) {
                faceDetectionSystem.clearAnalysisHistory();
            }
        });
    }

    // Export data button
    const exportButton = document.getElementById('exportFaceData');
    if (exportButton) {
        exportButton.addEventListener('click', () => {
            if (faceDetectionSystem) {
                faceDetectionSystem.exportAnalysisData();
            }
        });
    }
}

// Global functions for integration
window.startFaceDetection = function() {
    if (faceDetectionSystem) {
        return faceDetectionSystem.startDetection();
    }
    return false;
};

window.stopFaceDetection = function() {
    if (faceDetectionSystem) {
        faceDetectionSystem.stopDetection();
    }
};

window.getFaceAnalysisHistory = function() {
    if (faceDetectionSystem) {
        return faceDetectionSystem.getAnalysisHistory();
    }
    return [];
};

window.showBreathingExercise = function() {
    // Integration with existing breathing exercise functionality
    const breathingContent = `
        <div class="breathing-exercise">
            <h2>Guided Breathing Exercise</h2>
            <p>Face analysis detected stress indicators. This breathing exercise can help you relax.</p>
            <div class="breathing-circle">
                <div class="circle" id="breathingCircle"></div>
                <div class="instructions" id="breathingInstructions">Click Start to Begin</div>
            </div>
            <div class="breathing-controls">
                <button class="btn primary" onclick="startBreathingAnimation()">Start Exercise</button>
                <button class="btn secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    
    if (window.openModal) {
        window.openModal(breathingContent);
    }
};

window.startBreathingAnimation = function() {
    const circle = document.getElementById('breathingCircle');
    const instructions = document.getElementById('breathingInstructions');
    
    if (!circle || !instructions) return;
    
    let phase = 'inhale'; // inhale, hold, exhale
    let count = 0;
    const phases = {
        inhale: { duration: 4, text: 'Breathe In', scale: 1.5 },
        hold: { duration: 7, text: 'Hold', scale: 1.5 },
        exhale: { duration: 8, text: 'Breathe Out', scale: 1 }
    };
    
    const breathingInterval = setInterval(() => {
        const currentPhase = phases[phase];
        instructions.textContent = `${currentPhase.text} (${count + 1})`;
        circle.style.transform = `scale(${currentPhase.scale})`;
        circle.style.transition = `transform ${currentPhase.duration}s ease-in-out`;
        
        setTimeout(() => {
            count++;
            if (phase === 'inhale') {
                phase = 'hold';
            } else if (phase === 'hold') {
                phase = 'exhale';
            } else {
                phase = 'inhale';
                
                // Complete 5 cycles
                if (count >= 15) {
                    clearInterval(breathingInterval);
                    instructions.textContent = 'Exercise Complete! Well done.';
                    circle.style.transform = 'scale(1)';
                    
                    // Auto close after 3 seconds
                    setTimeout(() => {
                        if (window.closeModal) {
                            window.closeModal();
                        }
                    }, 3000);
                }
            }
        }, currentPhase.duration * 1000);
    }, 100);
};

// Add CSS for face detection components
const faceDetectionCSS = `
<style>
/* Face Detection UI Styles */
.face-detection-container {
    background: white;
    border-radius: 10px;
    padding: 2rem;
    margin: 2rem 0;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.face-detection-controls {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
    align-items: center;
}

.face-detection-status {
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
}

.face-detection-status.active {
    background: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.face-detection-status.inactive {
    background: #f8f9fa;
    color: #495057;
    border: 1px solid #e9ecef;
}

.current-emotions {
    margin-bottom: 2rem;
}

.emotion-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem;
    margin-bottom: 0.5rem;
    background: #f8f9fa;
    border-radius: 8px;
    transition: all 0.3s ease;
}

.emotion-item.dominant {
    background: #e3f2fd;
    border-left: 4px solid #2196f3;
    font-weight: 600;
}

.emotion-name {
    min-width: 80px;
    font-size: 0.9rem;
}

.emotion-bar {
    flex: 1;
    height: 8px;
    background: #e0e0e0;
    border-radius: 4px;
    overflow: hidden;
}

.emotion-fill {
    height: 100%;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    transition: width 0.5s ease;
}

.emotion-confidence {
    font-size: 0.85rem;
    color: #666;
    min-width: 40px;
    text-align: right;
}

.mood-indicator {
    padding: 1.5rem;
    border-radius: 10px;
    text-align: center;
    margin-bottom: 2rem;
    transition: all 0.3s ease;
}

.mood-indicator.positive {
    background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
    color: #155724;
}

.mood-indicator.negative {
    background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
    color: #721c24;
}

.mood-indicator.neutral {
    background: linear-gradient(135deg, #e2e3e5 0%, #d6d8db 100%);
    color: #383d41;
}

.mood-icon {
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.mood-text {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 0.25rem;
}

.mood-confidence {
    font-size: 0.9rem;
    opacity: 0.8;
}

.face-analysis-recommendations {
    margin-top: 2rem;
}

.recommendation-item {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    margin-bottom: 1rem;
    border-radius: 8px;
    transition: all 0.3s ease;
}

.recommendation-item.high {
    background: #fff3cd;
    border-left: 4px solid #ffc107;
}

.recommendation-item.medium {
    background: #e3f2fd;
    border-left: 4px solid #2196f3;
}

.recommendation-item.low {
    background: #d4edda;
    border-left: 4px solid #28a745;
}

.recommendation-item.general {
    background: #f8f9fa;
    border-left: 4px solid #6c757d;
}

.recommendation-icon {
    font-size: 1.5rem;
    flex-shrink: 0;
}

.recommendation-content h4 {
    margin: 0 0 0.5rem 0;
    font-size: 1rem;
}

.recommendation-content p {
    margin: 0 0 1rem 0;
    font-size: 0.9rem;
    line-height: 1.4;
}

.breathing-exercise {
    text-align: center;
    padding: 2rem;
}

.breathing-circle {
    position: relative;
    width: 200px;
    height: 200px;
    margin: 2rem auto;
}

.circle {
    width: 100%;
    height: 100%;
    border: 4px solid #667eea;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    opacity: 0.7;
    transform: scale(1);
}

.instructions {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 1.1rem;
    font-weight: 600;
    color: white;
    text-shadow: 0 2px 4px rgba(0,0,0,0.5);
}

.breathing-controls {
    margin-top: 2rem;
}

.urgent-care-modal {
    text-align: center;
    padding: 2rem;
    max-width: 500px;
}

.modal-icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.urgent-actions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin: 2rem 0;
}

.privacy-note {
    font-size: 0.85rem;
    color: #666;
    font-style: italic;
    margin-top: 1rem;
}

/* Camera feed styles */
#faceDetectionVideo {
    width: 100%;
    max-width: 640px;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

#faceDetectionCanvas {
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
}

/* Responsive design */
@media (max-width: 768px) {
    .face-detection-controls {
        flex-direction: column;
        align-items: stretch;
    }
    
    .emotion-item {
        flex-direction: column;
        gap: 0.5rem;
        align-items: stretch;
    }
    
    .urgent-actions {
        flex-direction: column;
    }
    
    .breathing-circle {
        width: 150px;
        height: 150px;
    }
}

/* Animation keyframes */
@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
}

.pulse {
    animation: pulse 2s infinite;
}
</style>
`;

// Add CSS to document
document.head.insertAdjacentHTML('beforeend', faceDetectionCSS);