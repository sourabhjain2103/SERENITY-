# Mental Health Platform - Digital Psychological Intervention System

A comprehensive web-based platform designed to address mental health challenges among college students through AI-guided support, professional counseling services, peer community, and psychological assessment tools.

## 🎯 Project Overview

This platform addresses the growing mental health crisis in higher education institutions by providing:

- **AI-guided First-Aid Support**: Interactive chatbot offering coping strategies and crisis detection
- **Confidential Booking System**: Anonymous appointment scheduling with counselors
- **Psychoeducational Resource Hub**: Multi-language resources including videos, audio, and guides
- **Peer Support Platform**: Moderated community forum for peer-to-peer support
- **Admin Dashboard**: Analytics and monitoring tools for institutional insights
- **Psychological Screening Tools**: PHQ-9, GAD-7, and GHQ-12 assessments

## 🏗️ Architecture

### Frontend
- **HTML5/CSS3/JavaScript** - Core web technologies
- **Responsive Design** - Mobile-first approach
- **Progressive Web App** capabilities
- **Font Awesome** icons
- **Modern CSS Grid/Flexbox** layouts

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **MongoDB** - Database (with Mongoose ODM)
- **JWT** - Authentication
- **Socket.io** - Real-time communication
- **Nodemailer** - Email notifications

### Security & Privacy
- **Anonymous user identification**
- **Data encryption**
- **GDPR compliance**
- **Crisis detection and escalation**
- **Confidential communication channels**

## 📋 Features

### 🤖 AI-Guided Support System
- **Intelligent Chat Interface**: Natural language processing for mental health conversations
- **Crisis Detection**: Automatic identification of high-risk situations
- **Coping Strategy Recommendations**: Personalized mental health guidance
- **24/7 Availability**: Round-the-clock support access
- **Conversation History**: Anonymous session tracking

### 📅 Appointment Booking System
- **Anonymous Booking**: Privacy-preserving appointment scheduling
- **Multiple Service Types**: Individual counseling, crisis intervention, group therapy
- **Urgency Classification**: Priority-based scheduling
- **Automated Reminders**: Email/SMS notifications
- **Calendar Integration**: Counselor availability management

### 📚 Resource Hub
- **Educational Videos**: Mental health awareness and coping techniques
- **Guided Audio**: Meditation, relaxation, and breathing exercises
- **Multilingual Guides**: Regional language support for inclusivity
- **Crisis Helplines**: Emergency contact information
- **Self-Help Tools**: Interactive mental health exercises

### 👥 Peer Support Community
- **Moderated Forums**: Safe spaces for peer discussions
- **Topic Categories**: Organized by mental health themes
- **Anonymous Participation**: Privacy-protected community engagement
- **Volunteer Moderation**: Trained student moderator system
- **Resource Sharing**: Community-driven mental health tips

### 📊 Mental Health Screening
- **PHQ-9 Depression Screening**: Validated depression assessment tool
- **GAD-7 Anxiety Screening**: Standardized anxiety evaluation
- **GHQ-12 General Health**: Overall psychological wellbeing assessment
- **Instant Results**: Immediate scoring and recommendations
- **Professional Referrals**: Automated counseling suggestions

### 📈 Admin Dashboard
- **Anonymous Analytics**: Usage statistics without personal identification
- **Trend Analysis**: Mental health pattern recognition
- **Crisis Monitoring**: Real-time risk level tracking
- **Resource Utilization**: Platform usage insights
- **Intervention Planning**: Data-driven policy recommendations

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (v4.4 or higher)
- **Git** for version control
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-org/mental-health-platform.git
cd mental-health-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. **Configure MongoDB**
```bash
# Start MongoDB service
mongod

# Create database
mongo
use mental_health_platform
```

5. **Start the development server**
```bash
npm run dev
```

6. **Access the application**
- Open browser to `http://localhost:3000`

### Production Deployment

1. **Build the application**
```bash
npm run build
```

2. **Start production server**
```bash
npm start
```

3. **Configure reverse proxy** (nginx example)
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📁 Project Structure

```
mental-health-platform/
├── backend/                 # Server-side application
│   ├── api/                # API routes
│   │   ├── auth.js         # Authentication endpoints
│   │   ├── appointments.js # Appointment booking APIs
│   │   ├── chat.js         # AI chat system APIs
│   │   ├── screening.js    # Mental health assessment APIs
│   │   ├── resources.js    # Resource management APIs
│   │   ├── forum.js        # Community forum APIs
│   │   └── admin.js        # Admin dashboard APIs
│   ├── controllers/        # Business logic controllers
│   ├── models/            # Database models
│   └── server.js          # Main server file
├── frontend/              # Client-side application
│   ├── css/              # Stylesheets
│   │   ├── main.css      # Primary styles
│   │   └── components.css # Component-specific styles
│   ├── js/               # JavaScript modules
│   │   ├── main.js       # Core functionality
│   │   ├── chat.js       # Chat interface
│   │   ├── appointments.js # Booking system
│   │   └── screening.js  # Assessment tools
│   ├── components/       # Reusable UI components
│   └── index.html        # Main HTML file
├── database/             # Database schemas and migrations
├── docs/                # Project documentation
├── assets/              # Static resources
│   ├── images/          # Image files
│   ├── audio/           # Audio resources
│   └── videos/          # Video content
├── package.json         # Dependencies and scripts
├── .env.example        # Environment configuration template
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

## 🔧 Configuration

### Environment Variables

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/mental_health_platform
DB_NAME=mental_health_platform

# Server Configuration
PORT=3000
NODE_ENV=development

# JWT Configuration
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRE=24h

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# AI Service Configuration (optional)
OPENAI_API_KEY=your_openai_api_key
AI_SERVICE_URL=http://localhost:5000

# Security Configuration
SESSION_SECRET=your_session_secret
ENCRYPTION_KEY=your_encryption_key

# Admin Configuration
ADMIN_EMAIL=admin@your-institution.edu
ADMIN_PASSWORD=secure_admin_password
```

### Database Schema

The platform uses MongoDB with the following main collections:

- **users**: Anonymous user profiles and authentication
- **appointments**: Booking requests and scheduling information
- **chat_sessions**: AI conversation history
- **screening_results**: Mental health assessment data
- **forum_posts**: Community discussion content
- **resources**: Educational material metadata
- **analytics**: Anonymized usage statistics

## 🔐 Security Measures

### Privacy Protection
- **Anonymous User IDs**: No personally identifiable information stored
- **Data Encryption**: All sensitive data encrypted at rest and in transit
- **Secure Communication**: HTTPS/SSL encryption for all connections
- **Session Management**: Secure JWT token handling
- **Access Control**: Role-based permissions system

### Crisis Management
- **Automated Detection**: AI-powered crisis keyword monitoring
- **Immediate Alerts**: Real-time notifications to counseling staff
- **Emergency Protocols**: Defined escalation procedures
- **Safety Resources**: Always-available crisis contact information
- **Professional Referrals**: Seamless handoff to human counselors

## 📊 Mental Health Screening Tools

### PHQ-9 (Patient Health Questionnaire)
- **Purpose**: Depression screening and severity measurement
- **Questions**: 9 items covering major depression criteria
- **Scoring**: 0-27 scale with severity categories
- **Validation**: Extensively validated clinical tool

### GAD-7 (Generalized Anxiety Disorder)
- **Purpose**: Anxiety disorder screening
- **Questions**: 7 items measuring anxiety symptoms
- **Scoring**: 0-21 scale with severity levels
- **Clinical Use**: Widely adopted in healthcare settings

### GHQ-12 (General Health Questionnaire)
- **Purpose**: General psychological distress screening
- **Questions**: 12 items assessing overall mental health
- **Scoring**: 0-36 scale with interpretation guidelines
- **Applications**: Population-level mental health monitoring

## 🌐 API Documentation

### Authentication Endpoints
```
POST /api/auth/register        # Anonymous user registration
POST /api/auth/login           # User authentication
POST /api/auth/refresh         # Token refresh
DELETE /api/auth/logout        # User logout
```

### Appointment APIs
```
POST /api/appointments/book    # Schedule new appointment
GET /api/appointments/status   # Check appointment status
PUT /api/appointments/update   # Modify appointment
DELETE /api/appointments/cancel # Cancel appointment
```

### Chat System APIs
```
POST /api/chat/message         # Send chat message
GET /api/chat/history          # Retrieve conversation history
POST /api/chat/crisis-check    # Crisis detection endpoint
DELETE /api/chat/end-session   # End chat session
```

### Screening APIs
```
POST /api/screening/submit     # Submit assessment responses
GET /api/screening/results     # Retrieve screening results
GET /api/screening/history     # Assessment history
POST /api/screening/recommend  # Get recommendations
```

## 🧪 Testing

### Unit Tests
```bash
npm test                # Run all tests
npm run test:unit       # Unit tests only
npm run test:integration # Integration tests
npm run test:coverage   # Coverage report
```

### Manual Testing
- **Chat System**: Test AI responses and crisis detection
- **Booking System**: Verify appointment flow
- **Screening Tools**: Validate assessment accuracy
- **Mobile Responsiveness**: Cross-device compatibility
- **Accessibility**: Screen reader and keyboard navigation

## 🔄 Development Workflow

### Contributing Guidelines
1. **Fork the repository**
2. **Create feature branch**: `git checkout -b feature/new-feature`
3. **Commit changes**: `git commit -am 'Add new feature'`
4. **Push to branch**: `git push origin feature/new-feature`
5. **Create Pull Request**

### Code Standards
- **ESLint** for JavaScript linting
- **Prettier** for code formatting
- **JSDoc** for documentation
- **Semantic versioning** for releases
- **Conventional commits** for change tracking

## 🚨 Crisis Management Protocol

### Automatic Crisis Detection
1. **Keyword Monitoring**: AI scans for crisis indicators
2. **Risk Assessment**: Automated severity classification
3. **Immediate Alert**: Notification to counseling staff
4. **Resource Display**: Crisis helplines shown to user
5. **Follow-up Tracking**: Ensured professional contact

### Crisis Response Levels
- **Level 1 (Low)**: General support resources provided
- **Level 2 (Medium)**: Counseling referral recommended
- **Level 3 (High)**: Immediate professional intervention
- **Level 4 (Crisis)**: Emergency services contacted

## 📱 Mobile Application

### Progressive Web App Features
- **Offline Capability**: Core features available without internet
- **Push Notifications**: Crisis alerts and appointment reminders
- **App-like Experience**: Native mobile interface
- **Fast Loading**: Optimized performance
- **Install Prompt**: Add to home screen functionality

## 🌍 Internationalization

### Supported Languages
- **English**: Primary interface language
- **Hindi**: Regional language support
- **Local Languages**: Institution-specific additions
- **RTL Support**: Right-to-left language compatibility
- **Cultural Adaptation**: Culturally sensitive content

## 📈 Analytics and Reporting

### Usage Metrics
- **Daily Active Users**: Anonymous user engagement
- **Feature Utilization**: Most accessed platform areas
- **Crisis Incidents**: Frequency and resolution tracking
- **Appointment Patterns**: Booking trends and demand
- **Resource Popularity**: Content engagement statistics

### Privacy-Preserving Analytics
- **Differential Privacy**: Statistical noise for user protection
- **Aggregated Data Only**: No individual tracking
- **Retention Policies**: Automatic data purging
- **Consent Management**: User control over data usage

## 🤝 Support and Maintenance

### Technical Support
- **Documentation**: Comprehensive user guides
- **Video Tutorials**: Visual instruction materials
- **FAQ Section**: Common issue resolutions
- **Contact System**: Technical help requests

### System Maintenance
- **Regular Updates**: Security patches and feature additions
- **Database Backups**: Automated data protection
- **Performance Monitoring**: System health tracking
- **Uptime Goals**: 99.9% availability target

## 📄 Legal and Compliance

### Data Protection
- **GDPR Compliance**: European privacy regulation adherence
- **HIPAA Considerations**: Healthcare data protection
- **Educational Privacy**: FERPA compliance for student data
- **Consent Management**: Clear user permission systems

### Liability and Disclaimers
- **Not a Replacement**: Supplements but doesn't replace professional care
- **Emergency Situations**: Clear guidance for crisis scenarios
- **Accuracy Disclaimers**: Limitations of AI-generated advice
- **Professional Referrals**: Encouragement of professional consultation

## 🔮 Future Enhancements

### Planned Features
- **Machine Learning**: Improved AI conversation capabilities
- **Wearable Integration**: Stress and sleep pattern monitoring
- **Video Counseling**: Telehealth appointment options
- **Advanced Analytics**: Predictive mental health modeling
- **Research Integration**: Academic study participation opportunities

### Scalability Improvements
- **Microservices Architecture**: Modular system design
- **Cloud Deployment**: Scalable infrastructure options
- **CDN Integration**: Global content delivery
- **Load Balancing**: High-availability configurations

## 📞 Emergency Contacts

### Crisis Support
- **National Suicide Prevention Lifeline**: 988
- **Crisis Text Line**: Text HOME to 741741
- **Campus Counseling Center**: [Your Institution Number]
- **Local Emergency Services**: 911

### Technical Support
- **Platform Issues**: support@mental-health-platform.org
- **Security Concerns**: security@mental-health-platform.org
- **General Inquiries**: info@mental-health-platform.org

## 📚 Additional Resources

### Mental Health Organizations
- **National Alliance on Mental Illness (NAMI)**: nami.org
- **Mental Health America**: mha.org
- **American Psychological Association**: apa.org
- **World Health Organization**: who.int/mental_disorders

### Educational Materials
- **Mental Health First Aid**: mentalhealthfirstaid.org
- **Substance Abuse and Mental Health Services**: samhsa.gov
- **National Institute of Mental Health**: nimh.nih.gov

---

## ⚖️ License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 🙏 Acknowledgments

- **Mental Health Professionals**: Clinical guidance and validation
- **Student Focus Groups**: User experience feedback
- **Open Source Community**: Technical framework contributions
- **Educational Institutions**: Implementation partnerships
- **Research Organizations**: Evidence-based practice support

---

**Note**: This platform is designed to supplement, not replace, professional mental health services. If you or someone you know is in immediate danger or having thoughts of suicide, please contact emergency services or a crisis hotline immediately.

For more information about mental health resources and this platform, visit our documentation at [docs.mental-health-platform.org](https://docs.mental-health-platform.org).