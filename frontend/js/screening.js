// Mental Health Screening Tools (PHQ-9, GAD-7, GHQ-12)

class MentalHealthScreening {
    constructor() {
        this.currentScreening = null;
        this.currentQuestions = [];
        this.currentAnswers = [];
        this.currentQuestionIndex = 0;
        this.init();
    }

    init() {
        // Initialize screening buttons
        document.addEventListener('DOMContentLoaded', () => {
            const screeningButtons = document.querySelectorAll('[onclick^="startScreening"]');
            screeningButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    const screeningType = e.target.getAttribute('onclick').match(/startScreening\('(.+?)'\)/)[1];
                    this.startScreening(screeningType);
                });
            });
        });
    }

    startScreening(type) {
        this.currentScreening = type;
        this.currentAnswers = [];
        this.currentQuestionIndex = 0;
        
        const screeningData = this.getScreeningData(type);
        this.currentQuestions = screeningData.questions;
        
        const introContent = `
            <div class="screening-intro">
                <h2>${screeningData.title}</h2>
                <p>${screeningData.description}</p>
                
                <div class="screening-instructions">
                    <h3>Instructions:</h3>
                    <ul>
                        ${screeningData.instructions.map(instruction => `<li>${instruction}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="screening-disclaimer">
                    <p><strong>Important:</strong> This screening tool is for educational purposes only and does not replace professional mental health assessment. If you're experiencing severe symptoms or thoughts of self-harm, please seek immediate professional help.</p>
                </div>
                
                <div class="screening-privacy">
                    <p><i class="fas fa-lock"></i> <strong>Privacy:</strong> Your responses are completely anonymous and confidential. No personal information is stored.</p>
                </div>
                
                <button class="btn primary" onclick="mentalHealthScreening.beginQuestions()">Begin Screening (${this.currentQuestions.length} questions)</button>
                <button class="btn secondary" onclick="closeModal()">Cancel</button>
            </div>
        `;
        
        openModal(introContent);
    }

    getScreeningData(type) {
        const screenings = {
            'phq9': {
                title: 'PHQ-9 Depression Screening',
                description: 'The Patient Health Questionnaire (PHQ-9) is a widely used screening tool for depression. It asks about various symptoms you might have experienced over the past two weeks.',
                instructions: [
                    'Answer each question based on how often you\'ve experienced these feelings over the past 2 weeks',
                    'Be honest in your responses for the most accurate results',
                    'There are no right or wrong answers',
                    'The entire screening takes about 3-5 minutes'
                ],
                questions: [
                    {
                        text: "Little interest or pleasure in doing things",
                        id: "phq9_1"
                    },
                    {
                        text: "Feeling down, depressed, or hopeless",
                        id: "phq9_2"
                    },
                    {
                        text: "Trouble falling or staying asleep, or sleeping too much",
                        id: "phq9_3"
                    },
                    {
                        text: "Feeling tired or having little energy",
                        id: "phq9_4"
                    },
                    {
                        text: "Poor appetite or overeating",
                        id: "phq9_5"
                    },
                    {
                        text: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
                        id: "phq9_6"
                    },
                    {
                        text: "Trouble concentrating on things, such as reading the newspaper or watching television",
                        id: "phq9_7"
                    },
                    {
                        text: "Moving or speaking so slowly that other people could have noticed. Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
                        id: "phq9_8"
                    },
                    {
                        text: "Thoughts that you would be better off dead, or of hurting yourself in some way",
                        id: "phq9_9"
                    }
                ],
                scoringInfo: {
                    scale: "Over the last 2 weeks, how often have you been bothered by:",
                    options: [
                        { text: "Not at all", value: 0 },
                        { text: "Several days", value: 1 },
                        { text: "More than half the days", value: 2 },
                        { text: "Nearly every day", value: 3 }
                    ]
                }
            },
            'gad7': {
                title: 'GAD-7 Anxiety Screening',
                description: 'The Generalized Anxiety Disorder scale (GAD-7) is a screening tool for anxiety disorders. It measures anxiety symptoms over the past two weeks.',
                instructions: [
                    'Think about how often you\'ve felt anxious or worried over the past 2 weeks',
                    'Select the response that best describes your experience',
                    'Answer honestly for accurate results',
                    'This screening takes about 2-3 minutes'
                ],
                questions: [
                    {
                        text: "Feeling nervous, anxious, or on edge",
                        id: "gad7_1"
                    },
                    {
                        text: "Not being able to stop or control worrying",
                        id: "gad7_2"
                    },
                    {
                        text: "Worrying too much about different things",
                        id: "gad7_3"
                    },
                    {
                        text: "Trouble relaxing",
                        id: "gad7_4"
                    },
                    {
                        text: "Being so restless that it is hard to sit still",
                        id: "gad7_5"
                    },
                    {
                        text: "Becoming easily annoyed or irritable",
                        id: "gad7_6"
                    },
                    {
                        text: "Feeling afraid, as if something awful might happen",
                        id: "gad7_7"
                    }
                ],
                scoringInfo: {
                    scale: "Over the last 2 weeks, how often have you been bothered by:",
                    options: [
                        { text: "Not at all", value: 0 },
                        { text: "Several days", value: 1 },
                        { text: "More than half the days", value: 2 },
                        { text: "Nearly every day", value: 3 }
                    ]
                }
            },
            'ghq12': {
                title: 'GHQ-12 General Health Screening',
                description: 'The General Health Questionnaire (GHQ-12) is a screening tool for general psychological distress and overall mental well-being.',
                instructions: [
                    'Consider how your mental health has been recently compared to usual',
                    'Think about the past few weeks when answering',
                    'Choose the response that best fits your recent experience',
                    'This screening takes about 3-4 minutes'
                ],
                questions: [
                    {
                        text: "Been able to concentrate on whatever you're doing",
                        id: "ghq12_1",
                        positive: true
                    },
                    {
                        text: "Lost much sleep over worry",
                        id: "ghq12_2"
                    },
                    {
                        text: "Felt that you were playing a useful part in things",
                        id: "ghq12_3",
                        positive: true
                    },
                    {
                        text: "Felt capable of making decisions about things",
                        id: "ghq12_4",
                        positive: true
                    },
                    {
                        text: "Felt constantly under strain",
                        id: "ghq12_5"
                    },
                    {
                        text: "Felt you couldn't overcome your difficulties",
                        id: "ghq12_6"
                    },
                    {
                        text: "Been able to enjoy your normal day-to-day activities",
                        id: "ghq12_7",
                        positive: true
                    },
                    {
                        text: "Been able to face up to your problems",
                        id: "ghq12_8",
                        positive: true
                    },
                    {
                        text: "Been feeling unhappy and depressed",
                        id: "ghq12_9"
                    },
                    {
                        text: "Been losing confidence in yourself",
                        id: "ghq12_10"
                    },
                    {
                        text: "Been thinking of yourself as a worthless person",
                        id: "ghq12_11"
                    },
                    {
                        text: "Been feeling reasonably happy, all things considered",
                        id: "ghq12_12",
                        positive: true
                    }
                ],
                scoringInfo: {
                    scale: "Have you recently:",
                    options: [
                        { text: "Better than usual", value: 0 },
                        { text: "Same as usual", value: 1 },
                        { text: "Worse than usual", value: 2 },
                        { text: "Much worse than usual", value: 3 }
                    ],
                    positiveOptions: [
                        { text: "More so than usual", value: 0 },
                        { text: "Same as usual", value: 1 },
                        { text: "Less so than usual", value: 2 },
                        { text: "Much less than usual", value: 3 }
                    ]
                }
            }
        };

        return screenings[type];
    }

    beginQuestions() {
        this.currentQuestionIndex = 0;
        this.currentAnswers = [];
        this.showNextQuestion();
    }

    showNextQuestion() {
        if (this.currentQuestionIndex >= this.currentQuestions.length) {
            this.showResults();
            return;
        }

        const question = this.currentQuestions[this.currentQuestionIndex];
        const screeningData = this.getScreeningData(this.currentScreening);
        const isGHQ = this.currentScreening === 'ghq12';
        const isPositiveQuestion = question.positive;
        
        const options = isGHQ && isPositiveQuestion ? 
            screeningData.scoringInfo.positiveOptions : 
            screeningData.scoringInfo.options;

        const questionContent = `
            <div class="screening-question">
                <div class="question-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((this.currentQuestionIndex + 1) / this.currentQuestions.length) * 100}%"></div>
                    </div>
                    <span class="progress-text">Question ${this.currentQuestionIndex + 1} of ${this.currentQuestions.length}</span>
                </div>
                
                <h3 class="question-scale">${screeningData.scoringInfo.scale}</h3>
                <h2 class="question-text">${question.text}</h2>
                
                <div class="answer-options">
                    ${options.map((option, index) => `
                        <button class="answer-option" onclick="mentalHealthScreening.selectAnswer(${option.value})" data-value="${option.value}">
                            <span class="option-text">${option.text}</span>
                        </button>
                    `).join('')}
                </div>
                
                <div class="question-navigation">
                    ${this.currentQuestionIndex > 0 ? 
                        '<button class="btn secondary" onclick="mentalHealthScreening.previousQuestion()">Previous</button>' : 
                        '<div></div>'
                    }
                    <button class="btn secondary" onclick="closeModal()">Exit Screening</button>
                </div>
            </div>
        `;

        openModal(questionContent);
    }

    selectAnswer(value) {
        this.currentAnswers[this.currentQuestionIndex] = value;
        
        // Visual feedback
        const selectedButton = document.querySelector(`[data-value="${value}"]`);
        if (selectedButton) {
            selectedButton.classList.add('selected');
            
            // Short delay for user to see selection
            setTimeout(() => {
                this.currentQuestionIndex++;
                this.showNextQuestion();
            }, 300);
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.showNextQuestion();
        }
    }

    showResults() {
        const score = this.calculateScore();
        const interpretation = this.interpretScore(score);
        const screeningData = this.getScreeningData(this.currentScreening);
        
        const resultsContent = `
            <div class="screening-results">
                <div class="results-header">
                    <i class="fas fa-chart-line results-icon"></i>
                    <h2>Your ${screeningData.title} Results</h2>
                </div>
                
                <div class="score-display">
                    <div class="score-number">${score}</div>
                    <div class="score-label">Total Score</div>
                </div>
                
                <div class="interpretation ${interpretation.severity}">
                    <h3>${interpretation.level} ${interpretation.condition}</h3>
                    <p>${interpretation.description}</p>
                </div>
                
                <div class="recommendations">
                    <h3>Recommendations:</h3>
                    <ul>
                        ${interpretation.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="next-steps">
                    <h3>Next Steps:</h3>
                    <div class="action-buttons">
                        ${interpretation.urgentCare ? 
                            '<button class="btn primary crisis-btn" onclick="showHelplines()">Get Immediate Help</button>' : 
                            '<button class="btn primary" onclick="scrollToSection(\'appointments\'); closeModal();">Book Counseling Appointment</button>'
                        }
                        <button class="btn secondary" onclick="scrollToSection(\'resources\'); closeModal();">View Resources</button>
                        <button class="btn secondary" onclick="mentalHealthScreening.saveResults()">Save Results</button>
                    </div>
                </div>
                
                <div class="results-disclaimer">
                    <p><strong>Important:</strong> This screening is not a diagnosis. Only a qualified mental health professional can provide a proper diagnosis and treatment recommendations. If you're experiencing thoughts of self-harm or suicide, please seek immediate help.</p>
                </div>
                
                <button class="btn secondary" onclick="closeModal()">Close Results</button>
            </div>
        `;

        openModal(resultsContent);
    }

    calculateScore() {
        return this.currentAnswers.reduce((total, answer) => total + answer, 0);
    }

    interpretScore(score) {
        const interpretations = {
            'phq9': [
                { range: [0, 4], level: 'Minimal', severity: 'minimal', condition: 'Depression', description: 'You may have minimal or no depression symptoms.', urgentCare: false,
                  recommendations: ['Continue current self-care practices', 'Stay connected with friends and family', 'Maintain healthy lifestyle habits', 'Consider preventive mental health resources'] },
                { range: [5, 9], level: 'Mild', severity: 'mild', condition: 'Depression', description: 'You may be experiencing mild depression symptoms.', urgentCare: false,
                  recommendations: ['Consider talking to a counselor or therapist', 'Practice stress management techniques', 'Engage in regular physical activity', 'Maintain social connections'] },
                { range: [10, 14], level: 'Moderate', severity: 'moderate', condition: 'Depression', description: 'You may be experiencing moderate depression symptoms.', urgentCare: false,
                  recommendations: ['Seek professional counseling or therapy', 'Consider lifestyle changes to support mental health', 'Talk to your doctor about your symptoms', 'Build a support network'] },
                { range: [15, 19], level: 'Moderately Severe', severity: 'moderate-severe', condition: 'Depression', description: 'You may be experiencing moderately severe depression symptoms.', urgentCare: false,
                  recommendations: ['Seek professional help immediately', 'Consider medication evaluation with a doctor', 'Engage in regular therapy sessions', 'Ensure you have crisis support contacts'] },
                { range: [20, 27], level: 'Severe', severity: 'severe', condition: 'Depression', description: 'You may be experiencing severe depression symptoms.', urgentCare: true,
                  recommendations: ['Seek immediate professional help', 'Contact a mental health crisis service', 'Consider inpatient or intensive outpatient treatment', 'Ensure immediate safety and support'] }
            ],
            'gad7': [
                { range: [0, 4], level: 'Minimal', severity: 'minimal', condition: 'Anxiety', description: 'You may have minimal anxiety symptoms.', urgentCare: false,
                  recommendations: ['Continue healthy coping strategies', 'Practice relaxation techniques', 'Maintain regular exercise', 'Stay connected with supportive people'] },
                { range: [5, 9], level: 'Mild', severity: 'mild', condition: 'Anxiety', description: 'You may be experiencing mild anxiety symptoms.', urgentCare: false,
                  recommendations: ['Learn anxiety management techniques', 'Practice mindfulness or meditation', 'Consider counseling for coping strategies', 'Limit caffeine and alcohol'] },
                { range: [10, 14], level: 'Moderate', severity: 'moderate', condition: 'Anxiety', description: 'You may be experiencing moderate anxiety symptoms.', urgentCare: false,
                  recommendations: ['Seek professional counseling or therapy', 'Learn and practice coping skills', 'Consider medication evaluation', 'Join a support group'] },
                { range: [15, 21], level: 'Severe', severity: 'severe', condition: 'Anxiety', description: 'You may be experiencing severe anxiety symptoms.', urgentCare: true,
                  recommendations: ['Seek immediate professional help', 'Consider intensive therapy or treatment programs', 'Medication evaluation may be beneficial', 'Ensure you have crisis support available'] }
            ],
            'ghq12': [
                { range: [0, 11], level: 'Low', severity: 'minimal', condition: 'Psychological Distress', description: 'You appear to be experiencing low levels of psychological distress.', urgentCare: false,
                  recommendations: ['Continue current wellness practices', 'Maintain work-life balance', 'Stay connected with others', 'Monitor your mental health regularly'] },
                { range: [12, 15], level: 'Moderate', severity: 'moderate', condition: 'Psychological Distress', description: 'You may be experiencing moderate psychological distress.', urgentCare: false,
                  recommendations: ['Consider stress management techniques', 'Talk to a counselor about your concerns', 'Evaluate sources of stress in your life', 'Practice self-care regularly'] },
                { range: [16, 36], level: 'High', severity: 'severe', condition: 'Psychological Distress', description: 'You may be experiencing high levels of psychological distress.', urgentCare: true,
                  recommendations: ['Seek professional mental health support', 'Consider comprehensive mental health evaluation', 'Address immediate stressors with professional help', 'Ensure you have crisis support available'] }
            ]
        };

        const screeningInterpretations = interpretations[this.currentScreening];
        for (let interpretation of screeningInterpretations) {
            if (score >= interpretation.range[0] && score <= interpretation.range[1]) {
                return interpretation;
            }
        }
        
        return screeningInterpretations[screeningInterpretations.length - 1];
    }

    saveResults() {
        const score = this.calculateScore();
        const interpretation = this.interpretScore(score);
        const timestamp = new Date().toISOString();
        
        const results = {
            screeningType: this.currentScreening,
            score: score,
            interpretation: interpretation,
            timestamp: timestamp,
            anonymousId: 'SCREENING-' + Date.now()
        };
        
        // Save to localStorage for user's reference
        const savedResults = JSON.parse(localStorage.getItem('mentalHealthScreenings') || '[]');
        savedResults.push(results);
        localStorage.setItem('mentalHealthScreenings', JSON.stringify(savedResults));
        
        showAlert('Your screening results have been saved for your reference. You can view them in your browser settings.', 'success');
    }
}

// Global instance
const mentalHealthScreening = new MentalHealthScreening();

// Global function for backwards compatibility
function startScreening(type) {
    mentalHealthScreening.startScreening(type);
}

// Add CSS for screening interface
const screeningCSS = `
<style>
.screening-intro, .screening-question, .screening-results {
    text-align: left;
    max-width: 600px;
}

.question-progress {
    margin-bottom: 2rem;
}

.progress-bar {
    width: 100%;
    height: 8px;
    background-color: #e0e0e0;
    border-radius: 4px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    transition: width 0.3s ease;
}

.progress-text {
    display: block;
    text-align: center;
    margin-top: 0.5rem;
    font-size: 0.9rem;
    color: #666;
}

.question-scale {
    color: #667eea;
    margin-bottom: 1rem;
    font-size: 1.1rem;
}

.question-text {
    margin-bottom: 2rem;
    line-height: 1.4;
}

.answer-options {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 2rem;
}

.answer-option {
    padding: 1rem;
    border: 2px solid #e0e0e0;
    background-color: white;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.3s ease;
    text-align: left;
}

.answer-option:hover {
    border-color: #667eea;
    background-color: #f8f9ff;
}

.answer-option.selected {
    border-color: #667eea;
    background-color: #667eea;
    color: white;
}

.option-text {
    font-size: 1rem;
}

.question-navigation {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.results-header {
    text-align: center;
    margin-bottom: 2rem;
}

.results-icon {
    font-size: 3rem;
    color: #667eea;
    margin-bottom: 1rem;
}

.score-display {
    text-align: center;
    margin-bottom: 2rem;
    padding: 2rem;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 10px;
}

.score-number {
    font-size: 3rem;
    font-weight: bold;
}

.score-label {
    font-size: 1.2rem;
    opacity: 0.9;
}

.interpretation {
    padding: 1.5rem;
    border-radius: 8px;
    margin-bottom: 2rem;
}

.interpretation.minimal {
    background-color: #d4edda;
    border-left: 4px solid #28a745;
    color: #155724;
}

.interpretation.mild {
    background-color: #fff3cd;
    border-left: 4px solid #ffc107;
    color: #856404;
}

.interpretation.moderate {
    background-color: #ffeaa7;
    border-left: 4px solid #fd7e14;
    color: #833c02;
}

.interpretation.moderate-severe {
    background-color: #f8d7da;
    border-left: 4px solid #dc3545;
    color: #721c24;
}

.interpretation.severe {
    background-color: #f5c6cb;
    border-left: 4px solid #dc3545;
    color: #721c24;
}

.recommendations, .next-steps {
    margin-bottom: 2rem;
}

.recommendations ul, .next-steps ul {
    padding-left: 1.5rem;
}

.recommendations li, .next-steps li {
    margin-bottom: 0.5rem;
}

.action-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    margin-top: 1rem;
}

.crisis-btn {
    background-color: #dc3545 !important;
}

.crisis-btn:hover {
    background-color: #c82333 !important;
}

.results-disclaimer {
    background-color: #f8f9fa;
    padding: 1rem;
    border-radius: 5px;
    margin: 2rem 0;
    font-size: 0.9rem;
    color: #495057;
}

.screening-instructions ul, .screening-disclaimer p {
    margin: 1rem 0;
}

.screening-privacy {
    background-color: #e7f3ff;
    padding: 1rem;
    border-radius: 5px;
    margin: 1rem 0;
    color: #004085;
}

@media (max-width: 768px) {
    .action-buttons {
        flex-direction: column;
    }
    
    .question-navigation {
        flex-direction: column;
        gap: 1rem;
    }
    
    .score-display {
        padding: 1.5rem;
    }
    
    .score-number {
        font-size: 2rem;
    }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', screeningCSS);