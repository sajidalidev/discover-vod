# PlateVision AI - Full Stack Web Application

🚗 **Real-time Number Plate Detection & Recognition System**

A complete web application that uses YOLOv8n for license plate detection and PaddleOCR for text extraction, with a modern React-inspired frontend interface.

## 🎯 Features

✅ **Real-time Detection:** Upload vehicle images and get instant plate detection
✅ **OCR Text Extraction:** Automatically reads text from detected license plates
✅ **Visual Feedback:** Bounding boxes and confidence scores on detected plates
✅ **Modern UI:** Clean, professional interface with responsive design
✅ **High Accuracy:** 98.2% mAP@50 detection rate
✅ **Fast Processing:** 3.3ms inference speed per image
✅ **API Ready:** RESTful API for integration with other systems

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (Browser)                    │
│  ┌────────────┐  ┌────────────┐  ┌──────────────┐      │
│  │  HTML5     │  │   CSS3     │  │ JavaScript   │      │
│  │  UI/UX     │  │  Styling   │  │  (Fetch API) │      │
│  └────────────┘  └────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────┘
                          │ HTTP POST /detect
                          ▼
┌─────────────────────────────────────────────────────────┐
│                  Backend (Flask Server)                  │
│  ┌────────────────────────────────────────────────┐    │
│  │              server.py (Python)                │    │
│  │  • Image receiving & preprocessing             │    │
│  │  • YOLO inference                              │    │
│  │  • OCR text extraction                         │    │
│  │  • Response formatting                         │    │
│  └────────────────────────────────────────────────┘    │
│                                                          │
│  ┌──────────────┐              ┌──────────────┐        │
│  │  YOLOv8n     │              │  PaddleOCR   │        │
│  │  (best100.pt)│              │  (English)   │        │
│  │  Detection   │              │  Text Extract│        │
│  └──────────────┘              └──────────────┘        │
└─────────────────────────────────────────────────────────┘
```

## 📁 Project Structure

```
Number_Plate_Detection_Yolov8n/
│
├── 🌐 Frontend Files
│   ├── index.html              # Main web interface
│   ├── styles.css              # Modern UI styling
│   └── app.js                  # Client-side logic (updated for backend)
│
├── 🔧 Backend Files
│   ├── server.py               # Flask API server (NEW)
│   └── requirements.txt        # Python dependencies (NEW)
│
├── 🤖 Model Files
│   ├── best100.pt              # YOLOv8n trained model (100 epochs)
│   ├── best20.pt               # Alternative model (20 epochs)
│   └── best200.pt              # Alternative model (200 epochs)
│
├── 📚 Documentation
│   ├── README.md               # Original project documentation
│   ├── SETUP.md                # Complete setup guide (NEW)
│   └── WEB_APP_README.md       # This file (NEW)
│
├── 🚀 Quick Start Scripts
│   ├── start_server.sh         # Linux/Mac startup script (NEW)
│   └── start_server.bat        # Windows startup script (NEW)
│
├── 📓 Training Notebooks
│   ├── Number_Plate_100_epoch.ipynb
│   ├── Number_Plate_200_epoch.ipynb
│   └── license_YOLO_testing.ipynb
│
├── 📊 Results & Data
│   ├── model_result/           # Training results
│   ├── cart_testing/           # Test images
│   ├── data.yaml              # Dataset configuration
│   └── vechileclass.zip       # Vehicle dataset
│
└── 🔧 Config
    └── .git/                   # Git repository
```

## 🚀 Quick Start

### For Linux/Mac:
```bash
./start_server.sh
```

### For Windows:
```bash
start_server.bat
```

### Manual Start:
```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Start backend server
python server.py

# 3. Open index.html in browser
open index.html  # Mac
start index.html # Windows
xdg-open index.html # Linux
```

📖 **For detailed setup instructions, see [SETUP.md](SETUP.md)**

## 🔌 API Documentation

### Endpoint: POST /detect

**Description:** Detects license plates in uploaded images and extracts text.

**Request:**
```http
POST http://localhost:5000/detect
Content-Type: multipart/form-data

Body:
  image: <binary file>
```

**Response (Success):**
```json
{
  "success": true,
  "plate_text": "ABC-1234",
  "confidence": "95.23%",
  "detected_objects": 1,
  "processing_time": "8.5 ms",
  "annotated_image": "data:image/jpeg;base64,/9j/4AAQ...",
  "detections": [
    {
      "text": "ABC-1234",
      "confidence": 0.9523,
      "bbox": [120, 450, 280, 510]
    }
  ]
}
```

**Response (Error):**
```json
{
  "error": "Error message description"
}
```

### Endpoint: GET /health

**Description:** Check server health status.

**Request:**
```http
GET http://localhost:5000/health
```

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true
}
```

## 🎨 Frontend Features

### Modern UI Components:
- **Responsive Design:** Works on desktop, tablet, and mobile
- **Drag & Drop:** Easy image upload interface
- **Real-time Feedback:** Loading states and progress indicators
- **Visual Detection:** Bounding boxes drawn on detected plates
- **Metrics Display:** Confidence scores and processing times
- **Error Handling:** User-friendly error messages

### Color Scheme:
- Primary Blue: `#2153ff`
- Background: `#f7f9fc`
- Text: `#0f1d40`
- Cards: `#ffffff` with shadows

## ⚙️ Backend Features

### Flask Server Capabilities:
- **Multi-threading:** Handle multiple requests concurrently
- **CORS Enabled:** Allow cross-origin requests from frontend
- **Image Processing:** OpenCV-based image manipulation
- **Model Inference:** YOLOv8n object detection
- **OCR Integration:** PaddleOCR for text recognition
- **Base64 Encoding:** Return annotated images to frontend
- **Error Handling:** Comprehensive exception management

### Processing Pipeline:
1. **Image Upload:** Receive image via multipart form data
2. **Preprocessing:** Convert to OpenCV format
3. **YOLO Detection:** Identify license plate regions
4. **Bounding Box:** Extract highest confidence detection
5. **OCR Processing:** Read text from plate region
6. **Annotation:** Draw boxes and labels on image
7. **Response:** Return JSON with text, confidence, and annotated image

## 📊 Performance Metrics

| Metric | Value |
|--------|-------|
| Precision | 0.988 |
| Recall | 0.968 |
| mAP@50 | 0.982 |
| mAP@50-95 | 0.765 |
| Preprocess Time | 0.4ms |
| Inference Time | 3.3ms |
| Postprocess Time | 5.4ms |
| Model Size | 6.3MB |

## 🛠️ Tech Stack

### Frontend:
- **HTML5:** Semantic markup
- **CSS3:** Modern styling with variables, grid, flexbox
- **JavaScript ES6+:** Async/await, Fetch API, Canvas API
- **Fonts:** Google Fonts (Inter)

### Backend:
- **Flask 3.0:** Python web framework
- **Flask-CORS:** Cross-origin resource sharing
- **Ultralytics 8.1:** YOLOv8n implementation
- **PaddleOCR 2.7:** Optical character recognition
- **OpenCV 4.9:** Computer vision operations
- **NumPy 1.24:** Numerical computing

## 🔐 Security Considerations

⚠️ **Current Implementation (Development):**
- CORS allows all origins (`*`)
- No authentication required
- Debug mode enabled

✅ **Production Recommendations:**
- Implement API authentication (JWT tokens, API keys)
- Restrict CORS to specific domains
- Add rate limiting (Flask-Limiter)
- Use HTTPS only
- Implement input validation and sanitization
- Add file size limits and type checking
- Deploy behind reverse proxy (Nginx)
- Use production WSGI server (Gunicorn)

## 📈 Scalability Options

### Horizontal Scaling:
- Deploy multiple backend instances
- Use load balancer (Nginx, HAProxy)
- Implement Redis for session management

### Performance Optimization:
- GPU acceleration for YOLO inference
- Image compression before processing
- Caching mechanism for repeated requests
- Async processing with Celery
- Database for result storage

### Cloud Deployment:
- **AWS:** EC2 + S3 + CloudFront
- **Google Cloud:** Compute Engine + Cloud Storage
- **Azure:** VM + Blob Storage
- **Heroku:** Simple deployment option
- **Docker:** Containerize for easy deployment

## 🧪 Testing

### Manual Testing:
1. Upload clear vehicle image → Should detect plate and extract text
2. Upload blurry image → Should show lower confidence or fail gracefully
3. Upload non-vehicle image → Should return "No plate detected"
4. Upload invalid file → Should show error message

### API Testing with cURL:
```bash
curl -X POST -F "image=@test_car.jpg" http://localhost:5000/detect

curl http://localhost:5000/health
```

### API Testing with Python:
```python
import requests

with open('test_car.jpg', 'rb') as f:
    response = requests.post(
        'http://localhost:5000/detect',
        files={'image': f}
    )
    print(response.json())
```

## 🐛 Troubleshooting

See [SETUP.md](SETUP.md) for common issues and solutions.

## 🤝 Contributing

Contributions welcome! Areas for improvement:
- [ ] Add authentication system
- [ ] Implement batch processing
- [ ] Add support for video streams
- [ ] Create mobile app version
- [ ] Add more OCR languages
- [ ] Implement result database
- [ ] Add export functionality (CSV, PDF)
- [ ] Create admin dashboard

## 📝 License

Free to use

## 👥 Credits

**Project Completed By:** Majid Hanif
**Provided By:** Machine Learning 1 Pvt Ltd
**Web Interface:** Enhanced with full-stack implementation

---

**⭐ If you find this project useful, please give it a star on GitHub!**
