# PlateVision AI - Setup Instructions

Complete guide to set up and run the Number Plate Detection web application with YOLOv8n and PaddleOCR.

## Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/majidhanif230/Number_Plate_Detection_Yolov8n.git
cd Number_Plate_Detection_Yolov8n
```

### 2. Create Virtual Environment (Recommended)

**On Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**On macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Python Dependencies

```bash
pip install -r requirements.txt
```

**Note:** This will install:
- Flask (Web server)
- Flask-CORS (Cross-origin resource sharing)
- Ultralytics (YOLOv8n)
- PaddleOCR (Optical Character Recognition)
- PaddlePaddle (Deep learning framework)
- OpenCV (Image processing)
- NumPy (Numerical computations)
- Pillow (Image handling)

Installation may take 5-10 minutes depending on your internet connection.

### 4. Verify Model Files

Ensure these model files are present in the project directory:
- `best100.pt` (YOLOv8n trained model - 100 epochs)
- `best20.pt` (Alternative model - 20 epochs)
- `best200.pt` (Alternative model - 200 epochs)

The server uses `best100.pt` by default. You can change this in `server.py` line 15.

## Running the Application

### Step 1: Start the Backend Server

In your terminal (with virtual environment activated):

```bash
python server.py
```

You should see output like:
```
Loading YOLO model...
Loading PaddleOCR...
==================================================
PlateVision AI Backend Server
==================================================
Server running on http://localhost:5000
Models loaded and ready!
==================================================
```

**Important:** Keep this terminal window open. The server must be running for the web interface to work.

### Step 2: Open the Web Interface

Open `index.html` in your web browser:

**Option A - Double Click:**
- Simply double-click `index.html` in your file explorer

**Option B - Using Python HTTP Server:**
```bash
# In a new terminal window (keep server.py running in the other)
python -m http.server 8000
```
Then open: http://localhost:8000

**Option C - Using Live Server (VS Code):**
- Install "Live Server" extension in VS Code
- Right-click `index.html` and select "Open with Live Server"

### Step 3: Test the Application

1. Click "Upload Vehicle Image" button
2. Select an image with a vehicle/license plate
3. Wait for processing (usually 2-10 seconds)
4. View results:
   - Detected plate with bounding box
   - Extracted text from the plate
   - Detection confidence score
   - Processing time

## Troubleshooting

### Issue: "CORS Error" in Browser Console

**Solution:** Make sure you opened the HTML file through a web server (Option B or C above), not just as a file:// URL.

### Issue: "Connection Refused" or "Failed to Fetch"

**Solution:** Ensure the Flask server is running on http://localhost:5000. Check the terminal where you ran `python server.py`.

### Issue: Model Loading Errors

**Solution:**
1. Verify `best100.pt` exists in the project directory
2. Try using a different model by editing line 15 in `server.py`:
   ```python
   model = YOLO('best20.pt')  # or 'best200.pt'
   ```

### Issue: OCR Not Working

**Solution:** PaddleOCR downloads language models on first run. Ensure you have internet connection during first execution.

### Issue: "No module named 'flask'" or Similar Import Errors

**Solution:** Make sure virtual environment is activated and requirements are installed:
```bash
pip install -r requirements.txt
```

### Issue: Slow Processing

**Solution:**
- First run is slower as models initialize
- Processing time depends on image size (try smaller images)
- GPU support: Install CUDA-enabled versions of PyTorch and PaddlePaddle for faster inference

## Testing with Sample Images

You can test with images from the `cart_testing` folder or any vehicle images with visible license plates.

**Best Results:**
- Clear, well-lit images
- Front-facing view of vehicle
- Minimal blur or motion
- Plate text is readable to human eye

## API Endpoints

### POST /detect
Upload an image for plate detection

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: image file

**Response:**
```json
{
  "success": true,
  "plate_text": "ABC-1234",
  "confidence": "95.23%",
  "detected_objects": 1,
  "processing_time": "8.5 ms",
  "annotated_image": "data:image/jpeg;base64,...",
  "detections": [...]
}
```

### GET /health
Check server status

**Response:**
```json
{
  "status": "healthy",
  "model_loaded": true
}
```

## Performance Metrics

- **Precision:** 0.988
- **Recall:** 0.968
- **mAP@50:** 0.982
- **mAP@50-95:** 0.765
- **Inference Speed:** 3.3ms per image
- **Model Size:** 6.3MB

## Tech Stack

**Backend:**
- Flask (Python web framework)
- YOLOv8n (Object detection)
- PaddleOCR (Text extraction)
- OpenCV (Image processing)

**Frontend:**
- HTML5
- CSS3 (Modern UI with glassmorphism)
- Vanilla JavaScript (Async/Await, Fetch API)

## Production Deployment

For production deployment:

1. **Use production WSGI server:**
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 server:app
   ```

2. **Set Flask to production mode:**
   - Remove `debug=True` from `server.py`

3. **Configure CORS properly:**
   - Update CORS settings in `server.py` for your domain

4. **Use HTTPS:**
   - Deploy behind Nginx or Apache with SSL certificate

5. **Optimize for scale:**
   - Use Redis for caching
   - Implement request queuing
   - Consider GPU hosting for faster inference

## Support

For issues or questions:
- Check GitHub Issues: https://github.com/majidhanif230/Number_Plate_Detection_Yolov8n/issues
- Review the original README.md for model training details

## License

Free to use

---

**Project by:** Majid Hanif
**Provided by:** Machine Learning 1 Pvt Ltd
