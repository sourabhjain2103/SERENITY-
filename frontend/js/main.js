// Main JavaScript for Mental Health Platform

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeModals();
});

// Navigation functionality
function initializeNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Enhanced scroll effects and animations
function initializeScrollEffects() {
    // Enhanced navbar scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Add active class to navigation links based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Modal functionality
function initializeModals() {
    // Create modal HTML structure
    const modalHTML = `
        <div id="universalModal" class="modal">
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <div id="modalBody">
                    <!-- Dynamic content will be inserted here -->
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const modal = document.getElementById('universalModal');
    const closeBtn = document.querySelector('.modal-close');
    
    // Close modal events
    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Utility Functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function openModal(content) {
    const modal = document.getElementById('universalModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('universalModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showAlert(message, type = 'info') {
    const alertHTML = `
        <div class="alert alert-${type}" style="
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            z-index: 10000;
            animation: slideIn 0.3s ease;
        ">
            ${message}
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', alertHTML);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        const alert = document.querySelector('.alert:last-child');
        if (alert) {
            alert.remove();
        }
    }, 3000);
}

// Quick Assessment Function
function startQuickAssessment() {
    const assessmentContent = `
        <h2>Quick Mental Health Check</h2>
        <p>This brief assessment will help you understand your current mental health status.</p>
        <div class="quick-assessment">
            <p><strong>How have you been feeling over the past week?</strong></p>
            <div class="assessment-options">
                <button class="btn secondary" onclick="completeQuickAssessment('great')">Great - Feeling positive and energetic</button>
                <button class="btn secondary" onclick="completeQuickAssessment('good')">Good - Generally doing well</button>
                <button class="btn secondary" onclick="completeQuickAssessment('okay')">Okay - Some ups and downs</button>
                <button class="btn secondary" onclick="completeQuickAssessment('struggling')">Struggling - Finding things difficult</button>
                <button class="btn secondary" onclick="completeQuickAssessment('crisis')">In crisis - Need immediate help</button>
            </div>
        </div>
    `;
    
    openModal(assessmentContent);
}

function completeQuickAssessment(feeling) {
    let response = '';
    let recommendations = [];
    
    switch(feeling) {
        case 'great':
            response = "That's wonderful! It's great to hear you're feeling positive.";
            recommendations = [
                "Continue your current self-care practices",
                "Consider sharing your positive energy with peers",
                "Explore our wellness resources to maintain your well-being"
            ];
            break;
        case 'good':
            response = "It's good to hear you're doing well overall.";
            recommendations = [
                "Keep up your healthy habits",
                "Check out our educational resources",
                "Consider joining our peer support community"
            ];
            break;
        case 'okay':
            response = "It's normal to have ups and downs. You're not alone.";
            recommendations = [
                "Try our relaxation audio resources",
                "Consider speaking with our AI support",
                "Explore coping strategies in our wellness guides"
            ];
            break;
        case 'struggling':
            response = "We're here to support you through this difficult time.";
            recommendations = [
                "Book an appointment with our counseling service",
                "Try our AI-guided support for immediate help",
                "Take a more detailed mental health screening",
                "Connect with our peer support community"
            ];
            break;
        case 'crisis':
            response = "Your safety is our priority. Please seek immediate help.";
            recommendations = [
                "Call our crisis helpline: 1-800-CRISIS",
                "Contact campus counseling: ext. 2200",
                "If in immediate danger, call emergency services",
                "Book an urgent appointment with our crisis intervention team"
            ];
            break;
    }
    
    const resultContent = `
        <h2>Assessment Result</h2>
        <p>${response}</p>
        <h3>Recommended Actions:</h3>
        <ul>
            ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
        </ul>
        <div style="margin-top: 2rem;">
            <button class="btn primary" onclick="closeModal()">Understood</button>
            ${feeling === 'struggling' || feeling === 'crisis' ? 
                '<button class="btn secondary" onclick="scrollToSection(\'appointments\'); closeModal();">Book Appointment</button>' : 
                '<button class="btn secondary" onclick="scrollToSection(\'resources\'); closeModal();">View Resources</button>'
            }
        </div>
    `;
    
    openModal(resultContent);
}

// Resource loading functions
function loadResources(type) {
    let content = '';
    
    switch(type) {
        case 'videos':
            content = `
                <h2>Educational Videos</h2>
                <div class="resource-list">
                    <div class="resource-item">
                        <h3>Understanding Anxiety</h3>
                        <p>Learn about anxiety symptoms and management techniques</p>
                        <p><em>Duration: 15 minutes</em></p>
                    </div>
                    <div class="resource-item">
                        <h3>Coping with Depression</h3>
                        <p>Strategies for dealing with depressive episodes</p>
                        <p><em>Duration: 20 minutes</em></p>
                    </div>
                    <div class="resource-item">
                        <h3>Study Stress Management</h3>
                        <p>Techniques for managing academic pressure</p>
                        <p><em>Duration: 12 minutes</em></p>
                    </div>
                </div>
            `;
            break;
        case 'audio':
            content = `
                <h2>Relaxation Audio</h2>
                <div class="resource-list">
                    <div class="resource-item">
                        <h3>Guided Meditation (5 min)</h3>
                        <p>Quick relaxation for busy schedules</p>
                        <button class="btn secondary">Listen Now</button>
                    </div>
                    <div class="resource-item">
                        <h3>Deep Breathing Exercise</h3>
                        <p>Calm your mind with breathing techniques</p>
                        <button class="btn secondary">Listen Now</button>
                    </div>
                    <div class="resource-item">
                        <h3>Sleep Stories</h3>
                        <p>Relaxing stories to help you fall asleep</p>
                        <button class="btn secondary">Listen Now</button>
                    </div>
                </div>
            `;
            break;
        case 'guides':
            content = `
                <h2>Wellness Guides</h2>
                <div class="resource-list">
                    <div class="resource-item">
                        <h3>Mental Health First Aid</h3>
                        <p>Essential guide for supporting yourself and others</p>
                        <p>Available in: English, Hindi, Regional Languages</p>
                    </div>
                    <div class="resource-item">
                        <h3>College Life Balance</h3>
                        <p>Managing academics, social life, and personal well-being</p>
                        <p>Available in: English, Hindi, Regional Languages</p>
                    </div>
                    <div class="resource-item">
                        <h3>Building Resilience</h3>
                        <p>Develop emotional strength and coping skills</p>
                        <p>Available in: English, Hindi, Regional Languages</p>
                    </div>
                </div>
            `;
            break;
    }
    
    openModal(content);
}

function showHelplines() {
    const helplineContent = `
        <h2>Crisis Helplines</h2>
        <div class="helpline-list">
            <div class="helpline-item">
                <h3>National Crisis Helpline</h3>
                <p><strong>1-800-CRISIS</strong></p>
                <p>24/7 support for mental health emergencies</p>
            </div>
            <div class="helpline-item">
                <h3>Campus Counseling Center</h3>
                <p><strong>Extension 2200</strong></p>
                <p>Monday-Friday: 8 AM - 6 PM</p>
            </div>
            <div class="helpline-item">
                <h3>Student Support Services</h3>
                <p><strong>Extension 3100</strong></p>
                <p>24/7 student assistance and guidance</p>
            </div>
            <div class="helpline-item">
                <h3>Emergency Services</h3>
                <p><strong>911 (US) / 100 (India)</strong></p>
                <p>For immediate life-threatening emergencies</p>
            </div>
        </div>
        <p style="margin-top: 2rem; color: #666;">
            <em>All services are confidential. Don't hesitate to reach out if you need support.</em>
        </p>
    `;
    
    openModal(helplineContent);
}

// Add custom CSS for modal and alerts
const customCSS = `
<style>
.modal {
    display: none;
    position: fixed;
    z-index: 10000;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0,0,0,0.5);
    backdrop-filter: blur(5px);
}

.modal-content {
    background-color: white;
    margin: 5% auto;
    padding: 2rem;
    border-radius: 10px;
    width: 90%;
    max-width: 600px;
    max-height: 80vh;
    overflow-y: auto;
    position: relative;
    box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

.modal-close {
    position: absolute;
    right: 1rem;
    top: 1rem;
    font-size: 2rem;
    cursor: pointer;
    color: #666;
}

.modal-close:hover {
    color: #333;
}

.assessment-options {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 1rem;
}

.assessment-options .btn {
    text-align: left;
    padding: 1rem;
    border-radius: 8px;
}

.resource-list, .helpline-list {
    display: grid;
    gap: 1rem;
    margin-top: 1rem;
}

.resource-item, .helpline-item {
    padding: 1rem;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    background-color: #f9f9f9;
}

.helpline-item {
    border-left: 4px solid #ff6b6b;
}

@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', customCSS);