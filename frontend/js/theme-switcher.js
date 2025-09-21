// Theme Switcher for Mental Health Platform

// Available themes
const themes = {
    'default': 'Original Theme',
    'ocean': 'Calming Ocean 🌊',
    'forest': 'Forest Wellness 🌲',
    'sunrise': 'Sunrise Therapy 🌅',
    'lavender': 'Lavender Calm 💜',
    'healthcare': 'Modern Healthcare 🏥',
    'embrace': 'Warm Embrace 🤗',
    'dark-calm': 'Midnight Calm 🌙'
};

// Current theme
let currentTheme = localStorage.getItem('selectedTheme') || 'default';

// Initialize theme system
document.addEventListener('DOMContentLoaded', function() {
    createThemeSwitcher();
    applyTheme(currentTheme);
    updateThemeButton();
});

// Create theme switcher UI
function createThemeSwitcher() {
    const themeSwitcherHTML = `
        <div id="theme-switcher" class="theme-switcher">
            <button id="theme-button" class="theme-button btn-3d hover-3d-scale" title="Change Theme">
                🎨 <span class="theme-name">Theme</span>
            </button>
            <div id="theme-menu" class="theme-menu card-3d">
                <h3>Choose a Theme</h3>
                <div class="theme-options">
                    ${Object.entries(themes).map(([key, name]) => `
                        <button class="theme-option ${key === currentTheme ? 'active' : ''}" 
                                data-theme="${key}"
                                onclick="selectTheme('${key}')">
                            <div class="theme-preview theme-preview-${key}"></div>
                            <span>${name}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', themeSwitcherHTML);
    
    // Add event listeners
    const themeButton = document.getElementById('theme-button');
    const themeMenu = document.getElementById('theme-menu');
    
    themeButton.addEventListener('click', function(e) {
        e.stopPropagation();
        themeMenu.classList.toggle('show');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.theme-switcher')) {
            themeMenu.classList.remove('show');
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            themeMenu.classList.remove('show');
        }
    });
}

// Apply selected theme
function applyTheme(themeName) {
    const body = document.body;
    
    // Remove all theme classes
    Object.keys(themes).forEach(theme => {
        body.classList.remove(`theme-${theme}`);
    });
    
    // Apply new theme (except default)
    if (themeName !== 'default') {
        body.classList.add(`theme-${themeName}`);
    }
    
    currentTheme = themeName;
    localStorage.setItem('selectedTheme', themeName);
    
    // Update theme-specific styles
    updateThemeSpecificStyles(themeName);
    
    // Show theme change notification
    showThemeNotification(themes[themeName]);
}

// Select and apply theme
function selectTheme(themeName) {
    applyTheme(themeName);
    updateThemeButton();
    updateActiveThemeOption(themeName);
    document.getElementById('theme-menu').classList.remove('show');
}

// Update theme button text
function updateThemeButton() {
    const themeButton = document.getElementById('theme-button');
    const themeName = document.querySelector('.theme-name');
    if (themeName) {
        themeName.textContent = themes[currentTheme];
    }
}

// Update active theme option
function updateActiveThemeOption(selectedTheme) {
    document.querySelectorAll('.theme-option').forEach(option => {
        option.classList.remove('active');
        if (option.dataset.theme === selectedTheme) {
            option.classList.add('active');
        }
    });
}

// Update theme-specific styles dynamically
function updateThemeSpecificStyles(themeName) {
    // Update CSS custom properties based on theme
    const root = document.documentElement;
    
    switch(themeName) {
        case 'ocean':
            root.style.setProperty('--primary-color', '#2DD4BF');
            root.style.setProperty('--secondary-color', '#FB7185');
            root.style.setProperty('--accent-green', '#34D399');
            break;
        case 'forest':
            root.style.setProperty('--primary-color', '#059669');
            root.style.setProperty('--secondary-color', '#F59E0B');
            root.style.setProperty('--accent-green', '#10B981');
            break;
        case 'sunrise':
            root.style.setProperty('--primary-color', '#F97316');
            root.style.setProperty('--secondary-color', '#EC4899');
            root.style.setProperty('--accent-green', '#22C55E');
            break;
        case 'lavender':
            root.style.setProperty('--primary-color', '#8B5CF6');
            root.style.setProperty('--secondary-color', '#3B82F6');
            root.style.setProperty('--accent-green', '#06D6A0');
            break;
        case 'healthcare':
            root.style.setProperty('--primary-color', '#0EA5E9');
            root.style.setProperty('--secondary-color', '#10B981');
            root.style.setProperty('--accent-green', '#22C55E');
            break;
        case 'embrace':
            root.style.setProperty('--primary-color', '#FB7185');
            root.style.setProperty('--secondary-color', '#FBBF24');
            root.style.setProperty('--accent-green', '#34D399');
            break;
        default:
            // Reset to original values
            root.style.setProperty('--primary-color', '#667eea');
            root.style.setProperty('--secondary-color', '#ff6b6b');
            root.style.setProperty('--accent-green', '#4ecdc4');
            break;
    }
}

// Show theme change notification
function showThemeNotification(themeName) {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.theme-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'theme-notification card-3d floating-3d';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-palette"></i>
            <span>Theme changed to ${themeName}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-20px) translateZ(-10px) scale(0.8)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }
    }, 2500);
}

// Export theme functions for external use
window.ThemeSwitcher = {
    applyTheme,
    selectTheme,
    getCurrentTheme: () => currentTheme,
    getAvailableThemes: () => themes
};

// Add CSS for theme switcher
const themeSwitcherCSS = `
<style>
.theme-switcher {
    position: fixed;
    top: 100px;
    right: 20px;
    z-index: 1500;
}

.theme-button {
    background: var(--gradient-3d-primary);
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 25px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: var(--shadow-3d-medium);
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 140px;
    justify-content: center;
}

.theme-button:hover {
    transform: translateY(-3px) translateZ(10px);
    box-shadow: var(--shadow-3d-floating);
}

.theme-menu {
    position: absolute;
    top: 60px;
    right: 0;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 20px;
    padding: 20px;
    min-width: 280px;
    box-shadow: var(--shadow-3d-floating);
    transform: translateY(-20px) scale(0.8);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid rgba(255, 255, 255, 0.3);
}

.theme-menu.show {
    transform: translateY(0) scale(1);
    opacity: 1;
    visibility: visible;
}

.theme-menu h3 {
    margin: 0 0 15px 0;
    color: var(--gray-800);
    font-size: 16px;
    font-weight: 600;
    text-align: center;
}

.theme-options {
    display: grid;
    gap: 8px;
}

.theme-option {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border: 2px solid transparent;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.5);
    cursor: pointer;
    transition: all 0.2s ease;
    font-size: 14px;
    font-weight: 500;
    color: var(--gray-700);
}

.theme-option:hover {
    background: rgba(255, 255, 255, 0.8);
    transform: translateX(4px);
    border-color: var(--primary-color);
}

.theme-option.active {
    background: var(--primary-light);
    border-color: var(--primary-color);
    color: var(--primary-dark);
    font-weight: 600;
}

.theme-preview {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    flex-shrink: 0;
    border: 2px solid rgba(255, 255, 255, 0.5);
    position: relative;
    overflow: hidden;
}

.theme-preview-default { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.theme-preview-ocean { background: linear-gradient(135deg, #2DD4BF 0%, #0891B2 100%); }
.theme-preview-forest { background: linear-gradient(135deg, #059669 0%, #047857 100%); }
.theme-preview-sunrise { background: linear-gradient(135deg, #F97316 0%, #EC4899 100%); }
.theme-preview-lavender { background: linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%); }
.theme-preview-healthcare { background: linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%); }
.theme-preview-embrace { background: linear-gradient(135deg, #FB7185 0%, #F97316 100%); }
.theme-preview-dark-calm { background: linear-gradient(135deg, #22D3EE 0%, #0891B2 100%); }

.theme-notification {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 12px;
    padding: 16px 24px;
    box-shadow: var(--shadow-3d-floating);
    z-index: 2000;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid rgba(255, 255, 255, 0.3);
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 12px;
    color: var(--gray-800);
    font-weight: 600;
    font-size: 14px;
}

.notification-content i {
    color: var(--primary-color);
    font-size: 16px;
}

/* Mobile responsive */
@media (max-width: 768px) {
    .theme-switcher {
        top: 80px;
        right: 15px;
    }
    
    .theme-button {
        padding: 10px 16px;
        font-size: 13px;
        min-width: 120px;
    }
    
    .theme-menu {
        right: -20px;
        min-width: 260px;
    }
    
    .theme-notification {
        bottom: 20px;
        right: 20px;
        left: 20px;
        text-align: center;
    }
}

/* Dark theme adjustments */
.theme-dark-calm .theme-menu {
    background: rgba(31, 41, 55, 0.95);
    border-color: rgba(75, 85, 99, 0.5);
}

.theme-dark-calm .theme-menu h3 {
    color: #F3F4F6;
}

.theme-dark-calm .theme-option {
    background: rgba(55, 65, 81, 0.5);
    color: #D1D5DB;
    border-color: transparent;
}

.theme-dark-calm .theme-option:hover {
    background: rgba(75, 85, 99, 0.8);
}

.theme-dark-calm .theme-notification {
    background: rgba(31, 41, 55, 0.95);
    border-color: rgba(75, 85, 99, 0.5);
}

.theme-dark-calm .notification-content {
    color: #F3F4F6;
}
</style>
`;

// Add the CSS to the document
document.head.insertAdjacentHTML('beforeend', themeSwitcherCSS);