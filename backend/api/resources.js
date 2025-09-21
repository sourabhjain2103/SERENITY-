const express = require('express');
const router = express.Router();

// Get all resources
router.get('/', (req, res) => {
    res.json({
        success: true,
        resources: {
            videos: [
                { id: 1, title: 'Understanding Anxiety', duration: '15:00', category: 'anxiety' },
                { id: 2, title: 'Coping with Depression', duration: '20:00', category: 'depression' },
                { id: 3, title: 'Study Stress Management', duration: '12:00', category: 'academic' }
            ],
            audio: [
                { id: 1, title: 'Guided Meditation (5 min)', duration: '5:00', category: 'relaxation' },
                { id: 2, title: 'Deep Breathing Exercise', duration: '8:00', category: 'anxiety' },
                { id: 3, title: 'Sleep Stories', duration: '30:00', category: 'sleep' }
            ],
            guides: [
                { id: 1, title: 'Mental Health First Aid', language: 'English', category: 'general' },
                { id: 2, title: 'College Life Balance', language: 'English', category: 'academic' },
                { id: 3, title: 'Building Resilience', language: 'English', category: 'wellness' }
            ]
        }
    });
});

// Get resources by category
router.get('/category/:category', (req, res) => {
    const { category } = req.params;
    
    res.json({
        success: true,
        category,
        message: `Resources for ${category} category`,
        resources: []
    });
});

// Get crisis helplines
router.get('/helplines', (req, res) => {
    res.json({
        success: true,
        helplines: [
            {
                name: 'National Crisis Helpline',
                number: '1-800-CRISIS',
                description: '24/7 support for mental health emergencies',
                availability: '24/7'
            },
            {
                name: 'Campus Counseling Center',
                number: 'ext. 2200',
                description: 'Campus-based mental health support',
                availability: 'Monday-Friday: 8 AM - 6 PM'
            },
            {
                name: 'Student Support Services',
                number: 'ext. 3100',
                description: '24/7 student assistance and guidance',
                availability: '24/7'
            }
        ]
    });
});

module.exports = router;