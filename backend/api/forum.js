const express = require('express');
const router = express.Router();

// Get forum categories
router.get('/categories', (req, res) => {
    res.json({
        success: true,
        categories: [
            {
                id: 1,
                name: 'General Support',
                description: 'Share experiences and support each other',
                postCount: 24,
                color: '#667eea'
            },
            {
                id: 2,
                name: 'Academic Stress',
                description: 'Discuss study pressure and exam anxiety',
                postCount: 18,
                color: '#ff6b6b'
            },
            {
                id: 3,
                name: 'Self-Care Tips',
                description: 'Share wellness practices and healthy habits',
                postCount: 12,
                color: '#4ecdc4'
            }
        ]
    });
});

// Get posts for a category
router.get('/category/:categoryId/posts', (req, res) => {
    const { categoryId } = req.params;
    
    res.json({
        success: true,
        categoryId,
        posts: [],
        message: 'Forum posts endpoint - to be implemented'
    });
});

// Create new post
router.post('/posts', (req, res) => {
    try {
        const { title, content, categoryId } = req.body;
        const postId = 'POST-' + Date.now();
        
        res.json({
            success: true,
            postId,
            title,
            message: 'Post created successfully',
            timestamp: new Date().toISOString()
        });
        
    } catch (error) {
        console.error('Forum post error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create post'
        });
    }
});

// Get community guidelines
router.get('/guidelines', (req, res) => {
    res.json({
        success: true,
        guidelines: [
            'Be respectful and supportive',
            'Maintain anonymity',
            'No personal information sharing',
            'Crisis situations require immediate professional help',
            'Report inappropriate content',
            'Follow community standards'
        ]
    });
});

module.exports = router;