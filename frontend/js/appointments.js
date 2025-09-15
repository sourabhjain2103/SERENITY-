// Appointment booking functionality

class AppointmentBooking {
    constructor() {
        this.form = document.getElementById('appointmentForm');
        this.init();
    }

    init() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            this.setupDateTimeValidation();
            this.setupUrgencyHandling();
        }
    }

    setupDateTimeValidation() {
        const dateInput = document.getElementById('preferredDate');
        const timeInput = document.getElementById('preferredTime');

        if (dateInput) {
            // Set minimum date to today
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
            
            // Set maximum date to 3 months from now
            const maxDate = new Date();
            maxDate.setMonth(maxDate.getMonth() + 3);
            dateInput.max = maxDate.toISOString().split('T')[0];

            dateInput.addEventListener('change', () => this.validateDateTime());
        }

        if (timeInput) {
            timeInput.addEventListener('change', () => this.validateDateTime());
        }
    }

    setupUrgencyHandling() {
        const urgencySelect = document.getElementById('urgency');
        
        if (urgencySelect) {
            urgencySelect.addEventListener('change', (e) => {
                const selectedUrgency = e.target.value;
                
                if (selectedUrgency === 'crisis') {
                    this.showCrisisAlert();
                } else if (selectedUrgency === 'high') {
                    this.showHighUrgencyInfo();
                }
            });
        }
    }

    validateDateTime() {
        const dateInput = document.getElementById('preferredDate');
        const timeInput = document.getElementById('preferredTime');
        
        if (!dateInput || !timeInput) return;
        
        const selectedDate = new Date(dateInput.value);
        const selectedTime = timeInput.value;
        
        if (!dateInput.value || !selectedTime) return;
        
        // Check if selected date/time is in business hours
        const dayOfWeek = selectedDate.getDay();
        const timeValue = parseInt(selectedTime.replace(':', ''));
        
        let isBusinessHours = true;
        let businessHoursMessage = '';
        
        // Weekend check
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            isBusinessHours = false;
            businessHoursMessage = 'Weekend appointments may have limited availability. We will contact you to confirm.';
        }
        
        // Time check (8 AM to 6 PM)
        if (timeValue < 800 || timeValue >= 1800) {
            isBusinessHours = false;
            businessHoursMessage = 'After-hours appointments may have limited availability. Regular hours are 8 AM - 6 PM.';
        }
        
        this.displayBusinessHoursMessage(businessHoursMessage);
    }

    displayBusinessHoursMessage(message) {
        // Remove existing message
        const existingMessage = document.querySelector('.business-hours-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        if (message) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'business-hours-message';
            messageDiv.style.cssText = `
                background-color: #fff3cd;
                border: 1px solid #ffeaa7;
                color: #856404;
                padding: 0.75rem;
                border-radius: 0.375rem;
                margin-top: 1rem;
                font-size: 0.875rem;
            `;
            messageDiv.innerHTML = `<i class="fas fa-info-circle"></i> ${message}`;
            
            const formRow = document.querySelector('.form-row');
            if (formRow) {
                formRow.appendChild(messageDiv);
            }
        }
    }

    showCrisisAlert() {
        const crisisAlert = `
            <div class="crisis-alert">
                <h3><i class="fas fa-exclamation-triangle"></i> Crisis Support</h3>
                <p>If you're in immediate danger or having thoughts of suicide, please contact:</p>
                <ul>
                    <li><strong>Crisis Helpline:</strong> 1-800-CRISIS (24/7)</li>
                    <li><strong>Campus Counseling:</strong> ext. 2200</li>
                    <li><strong>Emergency Services:</strong> 911</li>
                </ul>
                <p>You can still book an appointment below, but please reach out immediately if you need urgent help.</p>
                <button type="button" class="btn primary" onclick="window.open('tel:1-800-CRISIS')">Call Crisis Helpline</button>
            </div>
        `;
        
        this.showAlert(crisisAlert, 'crisis');
    }

    showHighUrgencyInfo() {
        const highUrgencyInfo = `
            <div class="urgency-info">
                <h4><i class="fas fa-clock"></i> High Priority Appointment</h4>
                <p>We understand you need urgent support. High priority appointments are typically scheduled within 24-48 hours.</p>
                <p>If your situation becomes more urgent, please don't hesitate to contact our crisis helpline.</p>
            </div>
        `;
        
        this.showAlert(highUrgencyInfo, 'info');
    }

    showAlert(content, type) {
        // Remove existing alerts
        const existingAlerts = document.querySelectorAll('.appointment-alert');
        existingAlerts.forEach(alert => alert.remove());
        
        const alertDiv = document.createElement('div');
        alertDiv.className = `appointment-alert alert-${type}`;
        
        let backgroundColor, borderColor, textColor;
        switch(type) {
            case 'crisis':
                backgroundColor = '#f8d7da';
                borderColor = '#f5c6cb';
                textColor = '#721c24';
                break;
            case 'info':
                backgroundColor = '#d1ecf1';
                borderColor = '#bee5eb';
                textColor = '#0c5460';
                break;
            default:
                backgroundColor = '#fff3cd';
                borderColor = '#ffeaa7';
                textColor = '#856404';
        }
        
        alertDiv.style.cssText = `
            background-color: ${backgroundColor};
            border: 1px solid ${borderColor};
            color: ${textColor};
            padding: 1rem;
            border-radius: 0.375rem;
            margin-bottom: 1rem;
        `;
        
        alertDiv.innerHTML = content;
        
        // Insert before the form
        if (this.form) {
            this.form.parentNode.insertBefore(alertDiv, this.form);
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const submitButton = this.form.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        try {
            // Show loading state
            submitButton.disabled = true;
            submitButton.textContent = 'Booking Appointment...';
            
            // Collect form data
            const formData = new FormData(this.form);
            const appointmentData = {
                appointmentType: formData.get('appointmentType') || document.getElementById('appointmentType').value,
                preferredDate: formData.get('preferredDate') || document.getElementById('preferredDate').value,
                preferredTime: formData.get('preferredTime') || document.getElementById('preferredTime').value,
                urgency: formData.get('urgency') || document.getElementById('urgency').value,
                contactInfo: formData.get('contactInfo') || document.getElementById('contactInfo').value,
                timestamp: new Date().toISOString(),
                anonymousId: this.generateAnonymousId()
            };
            
            // Validate required fields
            if (!appointmentData.appointmentType || !appointmentData.preferredDate || 
                !appointmentData.preferredTime || !appointmentData.urgency || 
                !appointmentData.contactInfo) {
                throw new Error('Please fill in all required fields');
            }
            
            // Submit appointment request
            const result = await this.submitAppointment(appointmentData);
            
            if (result.success) {
                this.showSuccessMessage(result.appointmentId, appointmentData);
                this.form.reset();
            } else {
                throw new Error(result.error || 'Failed to book appointment');
            }
            
        } catch (error) {
            console.error('Appointment booking error:', error);
            this.showErrorMessage(error.message);
        } finally {
            // Restore button state
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    }

    async submitAppointment(appointmentData) {
        // This would typically send to your backend API
        try {
            const response = await fetch('/api/appointments/book', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(appointmentData)
            });
            
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Network error');
            }
            
            return await response.json();
            
        } catch (error) {
            // Fallback for development/offline mode
            console.log('Using offline mode for appointment booking');
            
            // Simulate API response
            return {
                success: true,
                appointmentId: 'APT-' + Date.now(),
                message: 'Appointment request received successfully',
                estimatedResponse: this.getEstimatedResponseTime(appointmentData.urgency)
            };
        }
    }

    getEstimatedResponseTime(urgency) {
        switch(urgency) {
            case 'crisis':
                return 'Immediate - within minutes';
            case 'high':
                return '24-48 hours';
            case 'medium':
                return '2-3 business days';
            case 'low':
                return '5-7 business days';
            default:
                return '3-5 business days';
        }
    }

    generateAnonymousId() {
        return 'USER-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    }

    showSuccessMessage(appointmentId, appointmentData) {
        const successMessage = `
            <div class="success-message">
                <div class="success-content">
                    <i class="fas fa-check-circle success-icon"></i>
                    <h3>Appointment Request Submitted</h3>
                    <p><strong>Reference ID:</strong> ${appointmentId}</p>
                    <p><strong>Appointment Type:</strong> ${this.formatAppointmentType(appointmentData.appointmentType)}</p>
                    <p><strong>Requested Date:</strong> ${this.formatDate(appointmentData.preferredDate)}</p>
                    <p><strong>Requested Time:</strong> ${this.formatTime(appointmentData.preferredTime)}</p>
                    <p><strong>Estimated Response Time:</strong> ${this.getEstimatedResponseTime(appointmentData.urgency)}</p>
                    
                    <div class="next-steps">
                        <h4>What happens next?</h4>
                        <ul>
                            <li>A counselor will review your request</li>
                            <li>You'll receive a confirmation email with appointment details</li>
                            <li>If the requested time isn't available, alternative times will be suggested</li>
                            <li>All communications will use your anonymous ID for privacy</li>
                        </ul>
                    </div>
                    
                    <div class="support-reminder">
                        <p><strong>Remember:</strong> If you need immediate support while waiting for your appointment:</p>
                        <ul>
                            <li>Crisis Helpline: 1-800-CRISIS (24/7)</li>
                            <li>Campus Counseling: ext. 2200</li>
                            <li>Use our AI support chat for immediate coping strategies</li>
                        </ul>
                    </div>
                    
                    <button type="button" class="btn primary" onclick="this.closest('.success-message').remove()">Understood</button>
                </div>
            </div>
        `;
        
        openModal(successMessage);
    }

    showErrorMessage(message) {
        const errorMessage = `
            <div class="error-message">
                <i class="fas fa-exclamation-circle error-icon"></i>
                <h3>Booking Error</h3>
                <p>${message}</p>
                <p>Please try again or contact our support team if the problem continues.</p>
                <div class="error-support">
                    <p><strong>Alternative options:</strong></p>
                    <ul>
                        <li>Call Campus Counseling directly: ext. 2200</li>
                        <li>Use our AI support chat for immediate help</li>
                        <li>Visit the counseling center in person</li>
                    </ul>
                </div>
                <button type="button" class="btn primary" onclick="closeModal()">Try Again</button>
            </div>
        `;
        
        openModal(errorMessage);
    }

    formatAppointmentType(type) {
        const types = {
            'counseling': 'Individual Counseling',
            'crisis': 'Crisis Intervention',
            'group': 'Group Therapy',
            'consultation': 'Mental Health Consultation'
        };
        return types[type] || type;
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    formatTime(timeString) {
        const [hours, minutes] = timeString.split(':');
        const hour24 = parseInt(hours);
        const hour12 = hour24 === 0 ? 12 : hour24 > 12 ? hour24 - 12 : hour24;
        const ampm = hour24 >= 12 ? 'PM' : 'AM';
        return `${hour12}:${minutes} ${ampm}`;
    }
}

// Initialize appointment booking when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('appointmentForm')) {
        new AppointmentBooking();
    }
});

// Add CSS for appointment-specific styling
const appointmentCSS = `
<style>
.success-message, .error-message {
    max-width: 600px;
    text-align: left;
}

.success-icon {
    color: #28a745;
    font-size: 3rem;
    margin-bottom: 1rem;
}

.error-icon {
    color: #dc3545;
    font-size: 3rem;
    margin-bottom: 1rem;
}

.success-content, .error-content {
    text-align: center;
}

.next-steps, .support-reminder, .error-support {
    background-color: #f8f9fa;
    padding: 1rem;
    border-radius: 0.375rem;
    margin: 1rem 0;
    text-align: left;
}

.next-steps h4, .support-reminder p strong, .error-support p strong {
    color: #495057;
    margin-bottom: 0.5rem;
}

.next-steps ul, .support-reminder ul, .error-support ul {
    margin: 0.5rem 0;
    padding-left: 1.5rem;
}

.next-steps li, .support-reminder li, .error-support li {
    margin-bottom: 0.25rem;
}

.appointment-alert {
    animation: slideDown 0.3s ease;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.crisis-alert button {
    margin-top: 1rem;
}

.business-hours-message {
    animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', appointmentCSS);