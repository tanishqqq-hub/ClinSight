# Hospital Patient Risk Prediction System - Frontend

A professional, production-ready frontend for predicting patient readmission risk and expected length of stay.

## 🏥 Overview

This application provides a clinical decision support interface for healthcare professionals to:
- Assess patient readmission risk within 30 days
- Estimate expected hospital length of stay
- View color-coded risk levels with clinical guidance

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with modern features (Grid, Flexbox, gradients)

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **npm** (comes with Node.js)
- **FastAPI Backend** running on `http://127.0.0.1:8000`

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

### 3. Ensure Backend is Running

Make sure your FastAPI backend is running:

```bash
# In your backend directory
uvicorn main:app --reload
```

## 📁 Project Structure

```
hospital-risk-frontend/
├── src/
│   ├── api/
│   │   └── client.js          # API communication layer
│   ├── components/
│   │   ├── PatientForm.jsx    # Patient data input form
│   │   └── ResultsPanel.jsx   # Prediction results display
│   ├── App.jsx                # Main application component
│   ├── App.css                # Application styles
│   └── main.jsx               # React entry point
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎯 Key Features

### Patient Input Form
- Age (0-120 years)
- Gender (Male/Female)
- Number of lab procedures
- Number of medications
- Number of diagnoses
- Number of inpatient visits

### Prediction Results
- **Readmission Risk**: Percentage with color-coded risk level
  - 🟢 Low Risk: Routine discharge planning
  - 🟡 Medium Risk: Enhanced discharge planning
  - 🔴 High Risk: Intensive case management
- **Expected Length of Stay**: Predicted days in hospital

### User Experience
- Real-time form validation
- Loading states during API calls
- Comprehensive error handling
- Responsive design (mobile-friendly)
- Accessibility features

## 🔧 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 API Integration

The frontend communicates with two FastAPI endpoints:

**POST /predict/readmission**
```json
{
  "age": 65,
  "gender": "Male",
  "num_lab_procedures": 25,
  "num_medications": 12,
  "num_diagnoses": 5,
  "num_inpatient": 1
}
```

**POST /predict/length-of-stay**
```json
{
  "age": 65,
  "gender": "Male",
  "num_lab_procedures": 25,
  "num_medications": 12,
  "num_diagnoses": 5,
  "num_inpatient": 1
}
```

## 🐛 Troubleshooting

### "Cannot reach backend" Error
- Verify FastAPI server is running: `curl http://127.0.0.1:8000/docs`
- Check CORS is enabled in your FastAPI backend

### CORS Issues
Add to your FastAPI `main.py`:
```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Port Already in Use
Change the port in `vite.config.js`:
```javascript
server: {
  port: 3000, // or any available port
}
```

## 📝 Code Architecture

### Separation of Concerns
- **API Layer** (`api/client.js`): All backend communication
- **Components** (`components/`): Reusable UI pieces
- **Main App** (`App.jsx`): State management and orchestration
- **Styles** (`App.css`): All visual styling

### Data Flow
```
User Input → PatientForm → App (validation) → API Client → FastAPI Backend
                                                              ↓
User Sees Results ← ResultsPanel ← App (state update) ← API Response
```

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized static files ready for deployment.

### Deploy Options
- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **AWS S3 + CloudFront**: Upload `dist/` folder
- **Docker**: Serve with nginx

## ⚠️ Important Notes

- This is a clinical decision support tool, **not a diagnostic system**
- Always use in conjunction with professional medical judgment
- Ensure compliance with HIPAA and local healthcare regulations
- Test thoroughly before production deployment

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📄 License

This project is for educational and internal use only.

## 👥 Support

For questions or issues, contact your team lead or senior engineer.

---

**Built with ❤️ for better patient outcomes**