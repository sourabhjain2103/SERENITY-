// Voice Assistant for Mental Health Platform
// Provides speech-to-text and text-to-speech functionality

class VoiceAssistant {
    constructor(chatBot) {
        this.chatBot = chatBot;
        this.isListening = false;
        this.isSpeaking = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.voices = [];
        this.selectedVoice = null;
        this.isSupported = this.checkSupport();
        
        // Voice settings
        this.settings = {
            language: 'en-US',
            rate: 0.9,
            pitch: 1,
            volume: 0.8,
            autoSpeak: true,
            continuousListening: false
        };

        this.init();
    }

    checkSupport() {
        const hasSpeechRecognition = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
        const hasSpeechSynthesis = 'speechSynthesis' in window;
        
        if (!hasSpeechRecognition || !hasSpeechSynthesis) {
            console.warn('Speech APIs not fully supported in this browser');
            return false;
        }
        return true;
    }

    init() {
        if (!this.isSupported) {
            this.showUnsupportedMessage();
            return;
        }

        this.setupSpeechRecognition();
        this.setupSpeechSynthesis();
        this.setupEventListeners();
        this.createVoiceControls();
        
        // Initialize voices when they become available
        if (this.synthesis.getVoices().length === 0) {
            this.synthesis.addEventListener('voiceschanged', () => {
                this.loadVoices();
            });
        } else {
            this.loadVoices();
        }
    }

    setupSpeechRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        this.recognition = new SpeechRecognition();
        
        this.recognition.continuous = false;
        this.recognition.interimResults = true;
        this.recognition.lang = this.settings.language;

        this.recognition.onstart = () => {
            this.isListening = true;
            this.updateVoiceButton('listening');
            this.showListeningIndicator();
        };

        this.recognition.onresult = (event) => {
            let transcript = '';
            let isFinal = false;

            for (let i = event.resultIndex; i < event.results.length; i++) {
                transcript += event.results[i][0].transcript;
                if (event.results[i].isFinal) {
                    isFinal = true;
                }
            }

            this.updateTranscript(transcript, isFinal);

            if (isFinal && transcript.trim()) {
                this.processVoiceInput(transcript.trim());
            }
        };

        this.recognition.onerror = (event) => {
            console.error('Speech recognition error:', event.error);
            this.handleRecognitionError(event.error);
            this.stopListening();
        };

        this.recognition.onend = () => {
            this.stopListening();
        };
    }

    setupSpeechSynthesis() {
        this.synthesis.addEventListener('voiceschanged', () => {
            this.loadVoices();
        });
    }

    loadVoices() {
        this.voices = this.synthesis.getVoices();
        
        // Prefer female, calm voices for mental health context
        const preferredVoices = [
            'Microsoft Zira - English (United States)',
            'Google US English Female',
            'Alex',
            'Samantha'
        ];

        for (const preferred of preferredVoices) {
            const voice = this.voices.find(v => v.name.includes(preferred) || v.name === preferred);
            if (voice) {
                this.selectedVoice = voice;
                break;
            }
        }

        // Fallback to first English voice
        if (!this.selectedVoice) {
            this.selectedVoice = this.voices.find(voice => voice.lang.startsWith('en')) || this.voices[0];
        }
    }

    setupEventListeners() {
        // Listen for bot messages to potentially speak them
        document.addEventListener('botMessageAdded', (event) => {
            if (this.settings.autoSpeak && !this.isSpeaking) {
                this.speak(event.detail.message);
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (event) => {
            // Ctrl/Cmd + Shift + V to toggle voice input
            if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'V') {
                event.preventDefault();
                this.toggleListening();
            }
            
            // Escape to stop current operations
            if (event.key === 'Escape') {
                this.stopAllVoiceOperations();
            }
        });
    }

    createVoiceControls() {
        const chatContainer = document.querySelector('.chat-input-container');
        if (!chatContainer) return;

        // Create voice controls container
        const voiceControls = document.createElement('div');
        voiceControls.className = 'voice-controls';
        voiceControls.innerHTML = `
            <button id="voiceButton" class="voice-btn btn-3d hover-3d-scale" title="Voice Input (Ctrl+Shift+V)">
                <i class="fas fa-microphone"></i>
            </button>
            <button id="speakButton" class="speak-btn btn-3d hover-3d-scale" title="Read Last Message">
                <i class="fas fa-volume-up"></i>
            </button>
            <button id="voiceSettings" class="voice-settings-btn btn-3d hover-3d-scale" title="Voice Settings">
                <i class="fas fa-cog"></i>
            </button>
        `;

        chatContainer.appendChild(voiceControls);

        // Add event listeners
        document.getElementById('voiceButton').addEventListener('click', () => {
            this.toggleListening();
        });

        document.getElementById('speakButton').addEventListener('click', () => {
            this.speakLastMessage();
        });

        document.getElementById('voiceSettings').addEventListener('click', () => {
            this.showVoiceSettings();
        });

        // Create listening indicator
        const listeningIndicator = document.createElement('div');
        listeningIndicator.id = 'listeningIndicator';
        listeningIndicator.className = 'listening-indicator';
        listeningIndicator.innerHTML = `
            <div class="listening-animation">
                <div class="listening-dot"></div>
                <div class="listening-dot"></div>
                <div class="listening-dot"></div>
            </div>
            <span>Listening...</span>
            <div id="transcriptPreview" class="transcript-preview"></div>
        `;
        document.body.appendChild(listeningIndicator);
    }

    toggleListening() {
        if (this.isListening) {
            this.stopListening();
        } else {
            this.startListening();
        }
    }

    startListening() {
        if (!this.isSupported || this.isListening) return;

        try {
            this.recognition.start();
        } catch (error) {
            console.error('Error starting speech recognition:', error);
            this.showAlert('Unable to start voice recognition. Please try again.', 'error');
        }
    }

    stopListening() {
        if (!this.isListening) return;

        this.isListening = false;
        this.recognition.stop();
        this.updateVoiceButton('idle');
        this.hideListeningIndicator();
    }

    updateVoiceButton(state) {
        const voiceButton = document.getElementById('voiceButton');
        const icon = voiceButton.querySelector('i');
        
        switch (state) {
            case 'listening':
                voiceButton.classList.add('active', 'listening');
                icon.className = 'fas fa-microphone-slash';
                voiceButton.title = 'Stop Listening';
                break;
            case 'processing':
                voiceButton.classList.add('processing');
                icon.className = 'fas fa-spinner fa-spin';
                voiceButton.title = 'Processing...';
                break;
            default: // idle
                voiceButton.classList.remove('active', 'listening', 'processing');
                icon.className = 'fas fa-microphone';
                voiceButton.title = 'Voice Input (Ctrl+Shift+V)';
        }
    }

    showListeningIndicator() {
        const indicator = document.getElementById('listeningIndicator');
        indicator.style.display = 'block';
    }

    hideListeningIndicator() {
        const indicator = document.getElementById('listeningIndicator');
        indicator.style.display = 'none';
        document.getElementById('transcriptPreview').textContent = '';
    }

    updateTranscript(transcript, isFinal) {
        const preview = document.getElementById('transcriptPreview');
        preview.textContent = transcript;
        preview.className = `transcript-preview ${isFinal ? 'final' : 'interim'}`;
    }

    processVoiceInput(transcript) {
        this.updateVoiceButton('processing');
        
        // Add slight delay for better UX
        setTimeout(() => {
            // Insert transcript into chat input
            const chatInput = document.getElementById('chatInput');
            if (chatInput) {
                chatInput.value = transcript;
                chatInput.focus();
                
                // Optionally send automatically or let user review
                if (this.settings.continuousListening) {
                    this.chatBot.sendMessage();
                } else {
                    // Just focus on the input so user can review/edit before sending
                    this.showAlert('Voice input captured. Review and press Enter to send.', 'success');
                }
            }
            
            this.updateVoiceButton('idle');
            this.hideListeningIndicator();
        }, 500);
    }

    speak(text) {
        if (!this.isSupported || this.isSpeaking) return;

        // Clean text for better speech
        const cleanText = this.prepareTextForSpeech(text);
        
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.voice = this.selectedVoice;
        utterance.rate = this.settings.rate;
        utterance.pitch = this.settings.pitch;
        utterance.volume = this.settings.volume;

        utterance.onstart = () => {
            this.isSpeaking = true;
            this.updateSpeakButton('speaking');
        };

        utterance.onend = () => {
            this.isSpeaking = false;
            this.updateSpeakButton('idle');
        };

        utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event.error);
            this.isSpeaking = false;
            this.updateSpeakButton('idle');
        };

        this.synthesis.speak(utterance);
    }

    stopSpeaking() {
        if (this.isSpeaking) {
            this.synthesis.cancel();
            this.isSpeaking = false;
            this.updateSpeakButton('idle');
        }
    }

    updateSpeakButton(state) {
        const speakButton = document.getElementById('speakButton');
        const icon = speakButton.querySelector('i');
        
        switch (state) {
            case 'speaking':
                speakButton.classList.add('active');
                icon.className = 'fas fa-volume-mute';
                speakButton.title = 'Stop Speaking';
                break;
            default: // idle
                speakButton.classList.remove('active');
                icon.className = 'fas fa-volume-up';
                speakButton.title = 'Read Last Message';
        }
    }

    speakLastMessage() {
        if (this.isSpeaking) {
            this.stopSpeaking();
            return;
        }

        const lastBotMessage = document.querySelector('.bot-message:last-child .message-content p');
        if (lastBotMessage) {
            this.speak(lastBotMessage.textContent);
        } else {
            this.showAlert('No message to read', 'info');
        }
    }

    prepareTextForSpeech(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold markdown
            .replace(/\*(.*?)\*/g, '$1') // Remove italic markdown
            .replace(/•/g, '') // Remove bullet points
            .replace(/\n/g, '. ') // Replace line breaks with pauses
            .replace(/\s+/g, ' ') // Normalize whitespace
            .trim();
    }

    handleRecognitionError(error) {
        let message = 'Voice recognition error occurred.';
        
        switch (error) {
            case 'network':
                message = 'Network error occurred during voice recognition.';
                break;
            case 'audio-capture':
                message = 'Microphone access failed. Please check permissions.';
                break;
            case 'not-allowed':
                message = 'Microphone permission denied. Please allow microphone access.';
                break;
            case 'no-speech':
                message = 'No speech detected. Please try again.';
                return; // Don't show alert for this common case
            case 'aborted':
                return; // User cancelled, don't show error
        }
        
        this.showAlert(message, 'error');
    }

    showVoiceSettings() {
        const settingsHTML = `
            <div class="voice-settings-panel">
                <h3>Voice Assistant Settings</h3>
                
                <div class="setting-group">
                    <label for="voiceSelect">Voice:</label>
                    <select id="voiceSelect" class="input-3d">
                        ${this.voices.map(voice => 
                            `<option value="${voice.name}" ${voice === this.selectedVoice ? 'selected' : ''}>
                                ${voice.name} (${voice.lang})
                            </option>`
                        ).join('')}
                    </select>
                </div>

                <div class="setting-group">
                    <label for="rateSlider">Speed: <span id="rateValue">${this.settings.rate}</span></label>
                    <input type="range" id="rateSlider" min="0.5" max="2" step="0.1" value="${this.settings.rate}" class="slider">
                </div>

                <div class="setting-group">
                    <label for="pitchSlider">Pitch: <span id="pitchValue">${this.settings.pitch}</span></label>
                    <input type="range" id="pitchSlider" min="0.5" max="2" step="0.1" value="${this.settings.pitch}" class="slider">
                </div>

                <div class="setting-group">
                    <label for="volumeSlider">Volume: <span id="volumeValue">${this.settings.volume}</span></label>
                    <input type="range" id="volumeSlider" min="0" max="1" step="0.1" value="${this.settings.volume}" class="slider">
                </div>

                <div class="setting-group">
                    <label>
                        <input type="checkbox" id="autoSpeakToggle" ${this.settings.autoSpeak ? 'checked' : ''}>
                        Automatically read bot responses
                    </label>
                </div>

                <div class="setting-group">
                    <label>
                        <input type="checkbox" id="continuousToggle" ${this.settings.continuousListening ? 'checked' : ''}>
                        Send voice input automatically
                    </label>
                </div>

                <div class="settings-actions">
                    <button id="testVoice" class="btn secondary btn-3d">Test Voice</button>
                    <button id="saveSettings" class="btn primary btn-3d">Save Settings</button>
                </div>
            </div>
        `;

        this.openModal(settingsHTML);
        this.setupSettingsListeners();
    }

    setupSettingsListeners() {
        const voiceSelect = document.getElementById('voiceSelect');
        const rateSlider = document.getElementById('rateSlider');
        const pitchSlider = document.getElementById('pitchSlider');
        const volumeSlider = document.getElementById('volumeSlider');
        const autoSpeakToggle = document.getElementById('autoSpeakToggle');
        const continuousToggle = document.getElementById('continuousToggle');

        // Real-time updates
        rateSlider.addEventListener('input', (e) => {
            document.getElementById('rateValue').textContent = e.target.value;
        });

        pitchSlider.addEventListener('input', (e) => {
            document.getElementById('pitchValue').textContent = e.target.value;
        });

        volumeSlider.addEventListener('input', (e) => {
            document.getElementById('volumeValue').textContent = e.target.value;
        });

        document.getElementById('testVoice').addEventListener('click', () => {
            const selectedVoice = this.voices.find(v => v.name === voiceSelect.value);
            const testUtterance = new SpeechSynthesisUtterance('Hello! This is how I will sound when reading messages.');
            testUtterance.voice = selectedVoice;
            testUtterance.rate = parseFloat(rateSlider.value);
            testUtterance.pitch = parseFloat(pitchSlider.value);
            testUtterance.volume = parseFloat(volumeSlider.value);
            this.synthesis.speak(testUtterance);
        });

        document.getElementById('saveSettings').addEventListener('click', () => {
            this.selectedVoice = this.voices.find(v => v.name === voiceSelect.value);
            this.settings.rate = parseFloat(rateSlider.value);
            this.settings.pitch = parseFloat(pitchSlider.value);
            this.settings.volume = parseFloat(volumeSlider.value);
            this.settings.autoSpeak = autoSpeakToggle.checked;
            this.settings.continuousListening = continuousToggle.checked;

            // Save to localStorage
            localStorage.setItem('voiceAssistantSettings', JSON.stringify(this.settings));
            localStorage.setItem('selectedVoiceName', this.selectedVoice?.name);

            this.closeModal();
            this.showAlert('Voice settings saved!', 'success');
        });
    }

    loadSavedSettings() {
        const savedSettings = localStorage.getItem('voiceAssistantSettings');
        const savedVoiceName = localStorage.getItem('selectedVoiceName');

        if (savedSettings) {
            this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
        }

        if (savedVoiceName) {
            const savedVoice = this.voices.find(v => v.name === savedVoiceName);
            if (savedVoice) {
                this.selectedVoice = savedVoice;
            }
        }
    }

    stopAllVoiceOperations() {
        this.stopListening();
        this.stopSpeaking();
    }

    showUnsupportedMessage() {
        const message = `
            <div class="voice-unsupported">
                <h3><i class="fas fa-exclamation-triangle"></i> Voice Features Unavailable</h3>
                <p>Your browser doesn't fully support voice features. For the best experience, please use:</p>
                <ul>
                    <li>Chrome (recommended)</li>
                    <li>Edge</li>
                    <li>Safari (limited support)</li>
                </ul>
                <p>You can still use the text chat normally.</p>
            </div>
        `;
        
        setTimeout(() => {
            this.openModal(message);
        }, 2000);
    }

    // Utility methods
    openModal(content) {
        if (window.openModal) {
            window.openModal(content);
        }
    }

    closeModal() {
        if (window.closeModal) {
            window.closeModal();
        }
    }

    showAlert(message, type) {
        if (window.showAlert) {
            window.showAlert(message, type);
        } else {
            console.log(`${type.toUpperCase()}: ${message}`);
        }
    }
}

// Integration with existing ChatBot
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('chatMessages')) {
        // Wait for ChatBot to be initialized
        setTimeout(() => {
            if (window.chatBot) {
                window.voiceAssistant = new VoiceAssistant(window.chatBot);
                
                // Modify ChatBot to trigger events for voice integration
                const originalAddBotMessage = window.chatBot.addBotMessage;
                window.chatBot.addBotMessage = function(message) {
                    originalAddBotMessage.call(this, message);
                    
                    // Dispatch event for voice assistant
                    const event = new CustomEvent('botMessageAdded', {
                        detail: { message: message }
                    });
                    document.dispatchEvent(event);
                };
            }
        }, 1000);
    }
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = VoiceAssistant;
}