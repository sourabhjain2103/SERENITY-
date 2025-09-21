// Enhanced 3D JavaScript Interactions for Mental Health Platform

// Initialize 3D effects when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initialize3DEffects();
    setupParallaxScrolling();
    setup3DChatInteractions();
    setupAdvanced3DAnimations();
    setup3DFormEnhancements();
});

// Main 3D effects initialization
function initialize3DEffects() {
    // Add 3D tilt effect based on mouse movement
    setupMouseTiltEffect();
    
    // Initialize 3D card flip interactions
    initialize3DCardFlips();
    
    // Setup 3D loading animations
    setup3DLoadingStates();
    
    // Initialize 3D scroll animations
    setup3DScrollAnimations();
}

// Mouse-based 3D tilt effect for elements
function setupMouseTiltEffect() {
    const tiltElements = document.querySelectorAll('.hover-3d-tilt, .card-3d, .nav-item-3d');
    
    tiltElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.1s ease';
        });
        
        element.addEventListener('mousemove', function(e) {
            if (window.innerWidth <= 768) return; // Disable on mobile
            
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / centerY * -10; // Max 10deg rotation
            const rotateY = (x - centerX) / centerX * 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transition = 'transform 0.3s ease';
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
        });
    });
}

// Initialize 3D card flip interactions with enhanced effects
function initialize3DCardFlips() {
    const flipCards = document.querySelectorAll('.card-3d-flip');
    
    flipCards.forEach(card => {
        let isFlipped = false;
        
        card.addEventListener('click', function(e) {
            e.preventDefault();
            isFlipped = !isFlipped;
            
            const inner = this.querySelector('.card-3d-flip-inner');
            if (isFlipped) {
                inner.style.transform = 'rotateY(180deg)';
                this.classList.add('flipped');
            } else {
                inner.style.transform = 'rotateY(0deg)';
                this.classList.remove('flipped');
            }
        });
        
        // Auto-flip back after 5 seconds of no interaction
        card.addEventListener('mouseenter', function() {
            clearTimeout(this.flipBackTimeout);
        });
        
        card.addEventListener('mouseleave', function() {
            if (isFlipped) {
                this.flipBackTimeout = setTimeout(() => {
                    isFlipped = false;
                    const inner = this.querySelector('.card-3d-flip-inner');
                    inner.style.transform = 'rotateY(0deg)';
                    this.classList.remove('flipped');
                }, 5000);
            }
        });
    });
}

// Enhanced 3D loading states
function setup3DLoadingStates() {
    // Create a reusable 3D loader
    window.show3DLoader = function(container) {
        const loader = document.createElement('div');
        loader.className = 'loader-3d';
        loader.innerHTML = `
            <div class="loader-3d-cube"></div>
            <div class="loader-3d-cube"></div>
            <div class="loader-3d-cube"></div>
            <div class="loader-3d-cube"></div>
            <div class="loader-3d-cube"></div>
            <div class="loader-3d-cube"></div>
        `;
        
        if (typeof container === 'string') {
            container = document.querySelector(container);
        }
        
        container.appendChild(loader);
        return loader;
    };
    
    window.hide3DLoader = function(loader) {
        if (loader && loader.parentNode) {
            loader.style.opacity = '0';
            setTimeout(() => {
                if (loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                }
            }, 300);
        }
    };
}

// 3D scroll-based animations
function setup3DScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                
                // Stagger animation for multiple elements
                const delay = element.dataset.animationDelay || 0;
                
                setTimeout(() => {
                    element.classList.add('animate-3d-in');
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0) translateZ(0) rotateX(0deg)';
                }, delay);
            }
        });
    }, observerOptions);
    
    // Observe all 3D animated elements
    document.querySelectorAll('.card-3d, .floating-3d, .text-3d').forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(50px) translateZ(-20px) rotateX(-10deg)';
        element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        element.dataset.animationDelay = index * 100; // Stagger by 100ms
        
        observer.observe(element);
    });
}

// Parallax scrolling effects
function setupParallaxScrolling() {
    const parallaxElements = document.querySelectorAll('.floating-3d, .bg-3d::before');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            if (element.classList.contains('floating-3d')) {
                const speed = 0.3;
                const yPos = -(scrolled * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });
    });
}

// Enhanced 3D chat interactions
function setup3DChatInteractions() {
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendButton');
    
    if (!chatMessages || !chatInput || !sendButton) return;
    
    // Enhance message sending with 3D effects
    function send3DMessage(messageText, isUser = true) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'} message-3d`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        messageContent.innerHTML = `<p>${messageText}</p>`;
        
        messageDiv.appendChild(messageContent);
        
        // Add 3D entry animation
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translateY(50px) translateZ(-20px) rotateX(-15deg)';
        
        chatMessages.appendChild(messageDiv);
        
        // Trigger 3D animation
        requestAnimationFrame(() => {
            messageDiv.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            messageDiv.style.opacity = '1';
            messageDiv.style.transform = 'translateY(0) translateZ(0) rotateX(0deg)';
        });
        
        // Scroll to bottom with smooth animation
        chatMessages.scrollTo({
            top: chatMessages.scrollHeight,
            behavior: 'smooth'
        });
    }
    
    // Override the original chat functionality
    window.send3DMessage = send3DMessage;
    
    // Add 3D button press effect
    sendButton.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(2px) translateZ(2px) scale(0.95)';
    });
    
    sendButton.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-3px) translateZ(10px) scale(1)';
    });
}

// Advanced 3D animations for specific interactions
function setupAdvanced3DAnimations() {
    // 3D button ripple effect
    document.querySelectorAll('.btn-3d').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.className = 'ripple-3d';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        });
    });
    
    // 3D navigation item glow effect
    document.querySelectorAll('.nav-item-3d').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 20px rgba(102,126,234,0.4), 0 0 40px rgba(102,126,234,0.2)';
            this.style.textShadow = '0 0 10px rgba(102,126,234,0.8)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
            this.style.textShadow = '';
        });
    });
    
    // 3D stat cards counting animation
    animateStatCards();
}

// Animate stat cards with 3D counting effect
function animateStatCards() {
    const statCards = document.querySelectorAll('.stat-card h3');
    
    statCards.forEach(card => {
        const finalValue = card.textContent;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(card, finalValue);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(card);
    });
}

function animateCount(element, finalValue) {
    if (finalValue === '24/7' || finalValue === '100%' || finalValue === 'Free') {
        element.style.opacity = '0';
        element.style.transform = 'translateZ(-50px) rotateX(-90deg)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateZ(0px) rotateX(0deg)';
        }, 200);
    }
}

// Enhanced 3D form interactions
function setup3DFormEnhancements() {
    // 3D floating labels
    document.querySelectorAll('.input-3d').forEach(input => {
        const label = input.parentElement.querySelector('.label-3d');
        if (!label) return;
        
        function updateLabel() {
            if (input.value || input === document.activeElement) {
                label.classList.add('floating');
            } else {
                label.classList.remove('floating');
            }
        }
        
        input.addEventListener('focus', updateLabel);
        input.addEventListener('blur', updateLabel);
        input.addEventListener('input', updateLabel);
        
        // Initial check
        updateLabel();
    });
    
    // 3D form validation effects
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            const inputs = this.querySelectorAll('.input-3d');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value && input.hasAttribute('required')) {
                    isValid = false;
                    
                    // 3D shake animation for invalid inputs
                    input.style.animation = 'shake3d 0.5s ease-in-out';
                    input.style.borderColor = '#ef4444';
                    input.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1), var(--shadow-3d-medium)';
                    
                    setTimeout(() => {
                        input.style.animation = '';
                        input.style.borderColor = '';
                        input.style.boxShadow = '';
                    }, 500);
                }
            });
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    });
}

// Utility functions for 3D effects
window.add3DEffect = function(element, effectType) {
    if (!element) return;
    
    switch (effectType) {
        case 'lift':
            element.classList.add('hover-3d-lift');
            break;
        case 'tilt':
            element.classList.add('hover-3d-tilt');
            break;
        case 'scale':
            element.classList.add('hover-3d-scale');
            break;
        case 'float':
            element.classList.add('floating-3d');
            break;
    }
};

window.remove3DEffect = function(element, effectType) {
    if (!element) return;
    
    switch (effectType) {
        case 'lift':
            element.classList.remove('hover-3d-lift');
            break;
        case 'tilt':
            element.classList.remove('hover-3d-tilt');
            break;
        case 'scale':
            element.classList.remove('hover-3d-scale');
            break;
        case 'float':
            element.classList.remove('floating-3d');
            break;
    }
};

// Performance optimization for mobile devices
function optimizeFor3D() {
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Reduce 3D effects on mobile for better performance
        document.documentElement.style.setProperty('--perspective', '600px');
        document.documentElement.style.setProperty('--depth-1', '3px');
        document.documentElement.style.setProperty('--depth-2', '6px');
        document.documentElement.style.setProperty('--depth-3', '9px');
        
        // Disable some intensive effects on mobile
        document.querySelectorAll('.floating-3d').forEach(el => {
            el.style.animation = 'none';
        });
    }
}

// Add CSS for additional 3D effects
const additional3DCSS = `
<style>
.ripple-3d {
    position: absolute;
    border-radius: 50%;
    background: rgba(255,255,255,0.6);
    transform: scale(0) translateZ(5px);
    animation: ripple3d 0.6s linear;
    pointer-events: none;
}

@keyframes ripple3d {
    to {
        transform: scale(2) translateZ(0);
        opacity: 0;
    }
}

@keyframes shake3d {
    0%, 100% { transform: translateX(0) translateZ(0) rotateY(0deg); }
    25% { transform: translateX(-10px) translateZ(5px) rotateY(-2deg); }
    75% { transform: translateX(10px) translateZ(5px) rotateY(2deg); }
}

.label-3d.floating {
    top: -10px !important;
    left: 15px !important;
    font-size: 0.85rem !important;
    color: var(--primary-color) !important;
    background: white !important;
    padding: 0 8px !important;
    border-radius: 4px !important;
    transform: translateZ(10px) !important;
}

.animate-3d-in {
    animation: slideIn3D 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes slideIn3D {
    from {
        opacity: 0;
        transform: translateY(50px) translateZ(-20px) rotateX(-10deg);
    }
    to {
        opacity: 1;
        transform: translateY(0) translateZ(0) rotateX(0deg);
    }
}

/* Enhanced mobile responsiveness */
@media (max-width: 768px) {
    .scene-3d {
        perspective: 600px;
    }
    
    .floating-3d {
        animation: none;
    }
    
    .hover-3d-lift:hover,
    .hover-3d-tilt:hover,
    .hover-3d-scale:hover {
        transform: translateY(-3px) translateZ(5px);
    }
}
</style>
`;

// Add the additional CSS to the document
document.head.insertAdjacentHTML('beforeend', additional3DCSS);

// Initialize performance optimizations
optimizeFor3D();

// Re-optimize on window resize
window.addEventListener('resize', optimizeFor3D);