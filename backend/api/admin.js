const express = require('express');
const router = express.Router();

// Get dashboard analytics
router.get('/dashboard', (req, res) => {
    res.json({
        success: true,
        analytics: {
            totalUsers: 247,
            dailyActiveUsers: 63,
            appointmentsToday: 12,
            crisisAlertsToday: 2,
            screeningsCompleted: 156,
            chatSessions: 89,
            trends: {
                userGrowth: '+15%',
                appointmentDemand: '+8%',
                crisisReports: '-3%'
            }
        },
        timestamp: new Date().toISOString()
    });
});

// Get usage statistics
router.get('/statistics', (req, res) => {
    res.json({
        success: true,
        statistics: {
            featureUsage: {
                aiChat: 342,
                appointments: 178,
                screening: 245,
                resources: 423,
                forum: 156
            },
            popularResources: [
                { name: 'Anxiety Management', views: 89 },
                { name: 'Study Stress Tips', views: 67 },
                { name: 'Sleep Hygiene', views: 54 }
            ],
            screeningResults: {
                phq9: { total: 89, averageScore: 8.3 },
                gad7: { total: 76, averageScore: 6.7 },
                ghq12: { total: 80, averageScore: 12.1 }
            }
        }
    });
});

// Get crisis monitoring data
router.get('/crisis-monitoring', (req, res) => {
    res.json({
        success: true,
        crisisData: {
            totalAlerts: 23,
            resolvedAlerts: 21,
            pendingAlerts: 2,
            riskLevels: {
                low: 15,
                medium: 6,
                high: 2
            },
            responseTime: {
                average: '12 minutes',
                fastest: '2 minutes',
                slowest: '45 minutes'
            }
        }
    });
});

// Get system health
router.get('/health', (req, res) => {
    res.json({
        success: true,
        system: {
            status: 'healthy',
            uptime: '99.8%',
            responseTime: '142ms',
            database: 'connected',
            services: {
                chat: 'operational',
                appointments: 'operational',
                screening: 'operational',
                notifications: 'operational'
            }
        }
    });
});

module.exports = router;