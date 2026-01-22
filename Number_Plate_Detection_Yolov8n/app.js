const uploadInput = document.getElementById("uploadInput");
const resetBtn = document.getElementById("resetBtn");
const canvas = document.getElementById("previewCanvas");
const plateText = document.getElementById("plateText");
const confidence = document.getElementById("confidence");
const objectCount = document.getElementById("objectCount");
const processTime = document.getElementById("processTime");

const ctx = canvas.getContext("2d");
const demoImage = new Image();
let lastObjectUrl = null;

const placeholder = {
  title: "Drop a vehicle image here",
  subtitle: "Upload to run the AI demo",
};

const renderPlaceholder = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#eef2ff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#41558f";
  ctx.font = "600 22px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(placeholder.title, canvas.width / 2, canvas.height / 2 - 10);
  ctx.font = "400 16px Inter, sans-serif";
  ctx.fillText(placeholder.subtitle, canvas.width / 2, canvas.height / 2 + 20);
};

const drawDetection = () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const { width, height } = canvas;

  const scale = Math.min(width / demoImage.width, height / demoImage.height);
  const drawWidth = demoImage.width * scale;
  const drawHeight = demoImage.height * scale;
  const offsetX = (width - drawWidth) / 2;
  const offsetY = (height - drawHeight) / 2;

  ctx.drawImage(demoImage, offsetX, offsetY, drawWidth, drawHeight);

  const boxWidth = drawWidth * 0.42;
  const boxHeight = drawHeight * 0.13;
  const boxX = offsetX + (drawWidth - boxWidth) / 2;
  const boxY = offsetY + drawHeight * 0.72;

  ctx.strokeStyle = "#1b4dff";
  ctx.lineWidth = 4;
  ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);

  ctx.fillStyle = "rgba(27, 77, 255, 0.18)";
  ctx.fillRect(boxX, boxY, boxWidth, boxHeight);

  ctx.fillStyle = "#0f1d40";
  ctx.font = "600 16px Inter, sans-serif";
  ctx.fillText("License Plate", boxX, boxY - 12);
};

const updateOutputs = ({ plate, score, objects, time }) => {
  plateText.textContent = plate;
  confidence.textContent = score;
  objectCount.textContent = objects;
  processTime.textContent = time;
};

const resetDemo = () => {
  renderPlaceholder();
  updateOutputs({ plate: "Upload an image to begin", score: "--", objects: "0", time: "--" });
  uploadInput.value = "";
  if (lastObjectUrl) {
    URL.revokeObjectURL(lastObjectUrl);
    lastObjectUrl = null;
  }
};

uploadInput.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (lastObjectUrl) {
    URL.revokeObjectURL(lastObjectUrl);
  }

  // Show loading state
  plateText.textContent = "Processing...";
  confidence.textContent = "...";
  objectCount.textContent = "...";
  processTime.textContent = "Processing...";

  try {
    // Create FormData and append the image
    const formData = new FormData();
    formData.append('image', file);

    // Send to backend
    const response = await fetch('http://localhost:5000/detect', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error('Detection failed');
    }

    const result = await response.json();

    if (result.success) {
      // Load the annotated image from backend
      demoImage.onload = () => {
        // The image already has detection boxes drawn by the backend
        const { width, height } = canvas;
        const scale = Math.min(width / demoImage.width, height / demoImage.height);
        const drawWidth = demoImage.width * scale;
        const drawHeight = demoImage.height * scale;
        const offsetX = (width - drawWidth) / 2;
        const offsetY = (height - drawHeight) / 2;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(demoImage, offsetX, offsetY, drawWidth, drawHeight);
      };
      demoImage.src = result.annotated_image;

      // Update outputs with real data
      updateOutputs({
        plate: result.plate_text,
        score: result.confidence,
        objects: result.detected_objects.toString(),
        time: result.processing_time,
      });
    } else {
      throw new Error(result.error || 'Unknown error');
    }
  } catch (error) {
    console.error('Error:', error);
    plateText.textContent = "Error: " + error.message;
    confidence.textContent = "--";
    objectCount.textContent = "0";
    processTime.textContent = "--";

    // Show original image on error
    lastObjectUrl = URL.createObjectURL(file);
    demoImage.onload = () => {
      const { width, height } = canvas;
      const scale = Math.min(width / demoImage.width, height / demoImage.height);
      const drawWidth = demoImage.width * scale;
      const drawHeight = demoImage.height * scale;
      const offsetX = (width - drawWidth) / 2;
      const offsetY = (height - drawHeight) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(demoImage, offsetX, offsetY, drawWidth, drawHeight);
    };
    demoImage.src = lastObjectUrl;
  }
});

resetBtn.addEventListener("click", resetDemo);

renderPlaceholder();
