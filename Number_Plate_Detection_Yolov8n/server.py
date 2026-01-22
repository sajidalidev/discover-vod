from flask import Flask, request, jsonify
from flask_cors import CORS
from ultralytics import YOLO
from paddleocr import PaddleOCR
import cv2
import numpy as np
import base64
import time
import os

app = Flask(__name__)
CORS(app)

# Initialize models
print("Loading YOLO model...")
model = YOLO('best100.pt')  # Using the 100 epoch trained model
print("Loading PaddleOCR...")
ocr = PaddleOCR(use_angle_cls=True, lang='en', show_log=False)

def extract_text_from_plate(image, box):
    """Extract text from detected license plate using OCR"""
    try:
        x1, y1, x2, y2 = map(int, box)
        plate_img = image[y1:y2, x1:x2]

        # Run OCR
        result = ocr.ocr(plate_img, cls=True)

        if result and result[0]:
            # Concatenate all detected text
            text = ' '.join([line[1][0] for line in result[0]])
            confidence = np.mean([line[1][1] for line in result[0]])
            return text, confidence
        return None, 0
    except Exception as e:
        print(f"OCR error: {str(e)}")
        return None, 0

def draw_detections(image, results):
    """Draw bounding boxes on the image"""
    annotated_image = image.copy()

    for result in results:
        boxes = result.boxes
        for box in boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])
            conf = float(box.conf[0])

            # Draw rectangle
            cv2.rectangle(annotated_image, (x1, y1), (x2, y2), (27, 77, 255), 3)

            # Draw label background
            label = f"Plate {conf:.2f}"
            label_size, _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.6, 2)
            cv2.rectangle(annotated_image, (x1, y1 - label_size[1] - 10),
                         (x1 + label_size[0], y1), (27, 77, 255), -1)

            # Draw label text
            cv2.putText(annotated_image, label, (x1, y1 - 5),
                       cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 2)

    return annotated_image

@app.route('/detect', methods=['POST'])
def detect_plate():
    try:
        start_time = time.time()

        # Get image from request
        if 'image' not in request.files:
            return jsonify({'error': 'No image provided'}), 400

        file = request.files['image']

        # Read image
        image_bytes = file.read()
        nparr = np.frombuffer(image_bytes, np.uint8)
        image = cv2.imdecode(nparr, cv2.IMREAD_COLOR)

        if image is None:
            return jsonify({'error': 'Invalid image'}), 400

        # Run YOLO detection
        results = model(image, conf=0.25)

        # Process results
        detected_plates = []
        plate_text = "No plate detected"
        avg_confidence = 0

        if results and len(results) > 0:
            result = results[0]
            boxes = result.boxes

            if len(boxes) > 0:
                # Get the box with highest confidence
                best_box_idx = boxes.conf.argmax()
                best_box = boxes.xyxy[best_box_idx]
                best_conf = float(boxes.conf[best_box_idx])

                # Extract text from best detection
                text, ocr_conf = extract_text_from_plate(image, best_box)

                if text:
                    plate_text = text
                    avg_confidence = (best_conf + ocr_conf) / 2
                else:
                    plate_text = "Plate detected (OCR failed)"
                    avg_confidence = best_conf

                detected_plates.append({
                    'text': plate_text,
                    'confidence': float(avg_confidence),
                    'bbox': best_box.tolist()
                })

        # Draw detections on image
        annotated_image = draw_detections(image, results)

        # Encode annotated image to base64
        _, buffer = cv2.imencode('.jpg', annotated_image)
        img_base64 = base64.b64encode(buffer).decode('utf-8')

        # Calculate processing time
        process_time = (time.time() - start_time) * 1000  # Convert to ms

        response = {
            'success': True,
            'plate_text': plate_text,
            'confidence': f"{avg_confidence * 100:.2f}%" if avg_confidence > 0 else "0%",
            'detected_objects': len(detected_plates),
            'processing_time': f"{process_time:.1f} ms",
            'annotated_image': f"data:image/jpeg;base64,{img_base64}",
            'detections': detected_plates
        }

        return jsonify(response)

    except Exception as e:
        print(f"Error: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy', 'model_loaded': True})

if __name__ == '__main__':
    print("\n" + "="*50)
    print("PlateVision AI Backend Server")
    print("="*50)
    print("Server running on http://localhost:5000")
    print("Models loaded and ready!")
    print("="*50 + "\n")
    app.run(debug=True, host='0.0.0.0', port=5000)
