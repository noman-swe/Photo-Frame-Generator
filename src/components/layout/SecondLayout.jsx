import React, { useState, useRef } from "react";
import { Upload, Download, X } from "lucide-react";

export default function BNPPhotoFrameGenerator() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [selectedFrame, setSelectedFrame] = useState("classic");
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const frames = {
    classic: {
      name: "Classic BNP",
      preview: (
        <div className="w-full h-24 relative bg-linear-to-br from-green-600 to-green-700 rounded flex items-center justify-center overflow-hidden">
          <div className="absolute inset-2 border-4 border-yellow-400 rounded"></div>
          <div className="absolute inset-3 bg-white/90 rounded"></div>
          <div className="absolute inset-4 bg-gray-200 rounded"></div>
        </div>
      ),
    },
    patriotic: {
      name: "Patriotic Pride",
      preview: (
        <div className="w-full h-24 relative bg-linear-to-r from-green-700 via-green-600 to-green-700 rounded flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-2 bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
          <div className="absolute bottom-0 left-0 right-0 h-2 bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-400"></div>
          <div className="absolute inset-2.5 bg-white rounded"></div>
          <div className="absolute inset-3.5 bg-gray-200 rounded"></div>
        </div>
      ),
    },
    elegant: {
      name: "Elegant Gold",
      preview: (
        <div className="w-full h-24 relative bg-linear-to-br from-yellow-600 via-yellow-500 to-yellow-600 rounded flex items-center justify-center overflow-hidden shadow-lg">
          <div className="absolute inset-1 bg-linear-to-br from-green-700 to-green-800 rounded"></div>
          <div className="absolute inset-2.5 border-2 border-yellow-400 rounded"></div>
          <div className="absolute inset-3.5 bg-white/95 rounded"></div>
          <div className="absolute inset-4.5 bg-gray-200 rounded"></div>
        </div>
      ),
    },
    modern: {
      name: "Modern Wave",
      preview: (
        <div className="w-full h-24 relative overflow-hidden rounded">
          <div className="absolute inset-0 bg-linear-to-br from-green-600 via-green-500 to-yellow-500"></div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)",
            }}
          ></div>
          <div className="absolute inset-3 bg-white rounded shadow-inner"></div>
          <div className="absolute inset-4 bg-gray-200 rounded"></div>
        </div>
      ),
    },
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const drawFrame = (ctx, canvasWidth, canvasHeight, frameType) => {
    const frameSize = 60;

    if (frameType === "classic") {
      // Outer green border with gradient
      const gradient1 = ctx.createLinearGradient(
        0,
        0,
        canvasWidth,
        canvasHeight,
      );
      gradient1.addColorStop(0, "#16a34a");
      gradient1.addColorStop(1, "#15803d");
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Yellow accent border
      ctx.fillStyle = "#facc15";
      ctx.fillRect(
        frameSize - 40,
        frameSize - 40,
        canvasWidth - (frameSize - 40) * 2,
        canvasHeight - (frameSize - 40) * 2,
      );

      // White inner border
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(
        frameSize - 30,
        frameSize - 30,
        canvasWidth - (frameSize - 30) * 2,
        canvasHeight - (frameSize - 30) * 2,
      );
    } else if (frameType === "patriotic") {
      // Green gradient background
      const gradient2 = ctx.createLinearGradient(0, 0, canvasWidth, 0);
      gradient2.addColorStop(0, "#15803d");
      gradient2.addColorStop(0.5, "#16a34a");
      gradient2.addColorStop(1, "#15803d");
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Top yellow stripe
      const topGradient = ctx.createLinearGradient(0, 0, canvasWidth, 0);
      topGradient.addColorStop(0, "#facc15");
      topGradient.addColorStop(0.5, "#fde047");
      topGradient.addColorStop(1, "#facc15");
      ctx.fillStyle = topGradient;
      ctx.fillRect(0, 0, canvasWidth, 20);

      // Bottom yellow stripe
      ctx.fillRect(0, canvasHeight - 20, canvasWidth, 20);

      // White inner area
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(
        frameSize - 35,
        frameSize - 30,
        canvasWidth - (frameSize - 35) * 2,
        canvasHeight - (frameSize - 30) * 2,
      );
    } else if (frameType === "elegant") {
      // Outer gold border
      const goldGradient = ctx.createLinearGradient(
        0,
        0,
        canvasWidth,
        canvasHeight,
      );
      goldGradient.addColorStop(0, "#ca8a04");
      goldGradient.addColorStop(0.5, "#eab308");
      goldGradient.addColorStop(1, "#ca8a04");
      ctx.fillStyle = goldGradient;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Green inner border
      const greenGradient = ctx.createLinearGradient(
        0,
        0,
        canvasWidth,
        canvasHeight,
      );
      greenGradient.addColorStop(0, "#15803d");
      greenGradient.addColorStop(1, "#166534");
      ctx.fillStyle = greenGradient;
      ctx.fillRect(
        frameSize - 50,
        frameSize - 50,
        canvasWidth - (frameSize - 50) * 2,
        canvasHeight - (frameSize - 50) * 2,
      );

      // Gold accent
      ctx.fillStyle = "#facc15";
      ctx.fillRect(
        frameSize - 35,
        frameSize - 35,
        canvasWidth - (frameSize - 35) * 2,
        canvasHeight - (frameSize - 35) * 2,
      );

      // White area
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(
        frameSize - 25,
        frameSize - 25,
        canvasWidth - (frameSize - 25) * 2,
        canvasHeight - (frameSize - 25) * 2,
      );
    } else if (frameType === "modern") {
      // Gradient background
      const modernGradient = ctx.createLinearGradient(
        0,
        0,
        canvasWidth,
        canvasHeight,
      );
      modernGradient.addColorStop(0, "#16a34a");
      modernGradient.addColorStop(0.5, "#22c55e");
      modernGradient.addColorStop(1, "#eab308");
      ctx.fillStyle = modernGradient;
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Diagonal pattern
      ctx.strokeStyle = "rgba(255,255,255,0.15)";
      ctx.lineWidth = 3;
      for (let i = -canvasHeight; i < canvasWidth + canvasHeight; i += 30) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + canvasHeight, canvasHeight);
        ctx.stroke();
      }

      // White inner area
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(
        frameSize - 30,
        frameSize - 30,
        canvasWidth - (frameSize - 30) * 2,
        canvasHeight - (frameSize - 30) * 2,
      );
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      const frameSize = 60;
      const canvasWidth = 1000;
      const canvasHeight = 1000;

      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      // Draw the frame
      drawFrame(ctx, canvasWidth, canvasHeight, selectedFrame);

      // Calculate image dimensions
      const imgWidth = canvasWidth - frameSize * 2;
      const imgHeight = canvasHeight - frameSize * 2;

      const scale = Math.min(imgWidth / img.width, imgHeight / img.height);
      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;
      const x = frameSize + (imgWidth - scaledWidth) / 2;
      const y = frameSize + (imgHeight - scaledHeight) / 2;

      ctx.drawImage(img, x, y, scaledWidth, scaledHeight);

      // Download
      const link = document.createElement("a");
      link.download = `BNP-framed-photo-${selectedFrame}.png`;
      link.href = canvas.toDataURL();
      link.click();
    };

    img.src = uploadedImage;
  };

  const clearImage = () => {
    setUploadedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const renderPreview = () => {
    if (selectedFrame === "classic") {
      return (
        <div className="relative p-8 bg-linear-to-br from-green-600 to-green-700 rounded-lg shadow-2xl">
          <div className="absolute inset-6 border-[6px] border-yellow-400 rounded"></div>
          <div className="absolute inset-8 bg-white rounded shadow-inner"></div>
          <div className="relative z-10 p-2">
            <img
              src={uploadedImage}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded"
            />
          </div>
        </div>
      );
    } else if (selectedFrame === "patriotic") {
      return (
        <div className="relative p-8 bg-linear-to-r from-green-700 via-green-600 to-green-700 rounded-lg shadow-2xl">
          <div className="absolute top-0 left-0 right-0 h-4 bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-400 rounded-t-lg"></div>
          <div className="absolute bottom-0 left-0 right-0 h-4 bg-linear-to-r from-yellow-400 via-yellow-300 to-yellow-400 rounded-b-lg"></div>
          <div className="absolute inset-7 bg-white rounded shadow-inner"></div>
          <div className="relative z-10 p-2">
            <img
              src={uploadedImage}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded"
            />
          </div>
        </div>
      );
    } else if (selectedFrame === "elegant") {
      return (
        <div className="relative p-10 bg-linear-to-br from-yellow-600 via-yellow-500 to-yellow-600 rounded-lg shadow-2xl">
          <div className="absolute inset-7 bg-linear-to-br from-green-700 to-green-800 rounded"></div>
          <div className="absolute inset-9 border-[5px] border-yellow-400 rounded"></div>
          <div className="absolute inset-11 bg-white/95 rounded shadow-inner"></div>
          <div className="relative z-10 p-1">
            <img
              src={uploadedImage}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded"
            />
          </div>
        </div>
      );
    } else {
      return (
        <div className="relative p-8 rounded-lg shadow-2xl overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-green-600 via-green-500 to-yellow-500"></div>
          <div
            className="absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(255,255,255,0.1) 15px, rgba(255,255,255,0.1) 30px)",
            }}
          ></div>
          <div className="absolute inset-7 bg-white rounded shadow-2xl"></div>
          <div className="relative z-10 p-2">
            <img
              src={uploadedImage}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain rounded"
            />
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 via-yellow-50 to-green-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-linear-to-r from-green-700 to-green-600 bg-clip-text text-transparent">
            BNP Photo Frame Generator
          </h1>
          <p className="text-gray-600 text-lg">
            Create stunning frames with BNP colors and design
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-green-600">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
              <div className="w-1 h-6 bg-linear-to-b from-green-600 to-yellow-500 rounded"></div>
              Choose Frame Style
            </h2>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {Object.entries(frames).map(([key, frame]) => (
                <button
                  key={key}
                  onClick={() => setSelectedFrame(key)}
                  className={`p-4 rounded-xl border-3 transition-all transform hover:scale-105 ${
                    selectedFrame === key
                      ? "border-green-600 bg-green-50 shadow-lg ring-2 ring-green-300"
                      : "border-gray-200 hover:border-green-400 hover:shadow-md"
                  }`}
                >
                  {frame.preview}
                  <p className="text-sm font-semibold text-gray-700 mt-3">
                    {frame.name}
                  </p>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />

              <label
                htmlFor="image-upload"
                className="flex items-center justify-center gap-3 w-full px-6 py-4 bg-linear-to-r from-green-600 to-green-700 text-white rounded-xl cursor-pointer hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Upload size={22} />
                <span className="font-semibold text-lg">Upload Your Photo</span>
              </label>

              {uploadedImage && (
                <button
                  onClick={clearImage}
                  className="flex items-center justify-center gap-3 w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all border-2 border-gray-300"
                >
                  <X size={20} />
                  <span className="font-medium">Clear Photo</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border-t-4 border-yellow-500">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
              <div className="w-1 h-6 bg-linear-to-b from-yellow-500 to-green-600 rounded"></div>
              Preview
            </h2>

            <div className="flex items-center justify-center bg-linear-to-br from-gray-50 to-gray-100 rounded-xl p-8 min-h-112.5">
              {uploadedImage ? (
                renderPreview()
              ) : (
                <div className="text-center text-gray-400">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-linear-to-br from-green-100 to-yellow-100 flex items-center justify-center">
                    <Upload size={64} className="text-green-600" />
                  </div>
                  <p className="text-xl font-medium text-gray-500">
                    Upload a photo to preview
                  </p>
                  <p className="text-sm text-gray-400 mt-2">
                    Your framed photo will appear here
                  </p>
                </div>
              )}
            </div>

            {uploadedImage && (
              <button
                onClick={handleDownload}
                className="flex items-center justify-center gap-3 w-full mt-6 px-6 py-4 bg-linear-to-r from-yellow-500 to-yellow-600 text-white rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Download size={22} />
                <span>Download Framed Photo</span>
              </button>
            )}
          </div>
        </div>

        <canvas ref={canvasRef} className="hidden" />
      </div>
    </div>
  );
}
