import React, { useEffect } from "react";

export default function PreviewCanvas({ canvasRef, userImage, frameImage }) {
  useEffect(() => {
    if (!userImage || !frameImage) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const userImg = new Image();
    const frameImg = new Image();

    userImg.src = userImage;
    frameImg.src = frameImage;

    frameImg.onload = () => {
      canvas.width = frameImg.width;
      canvas.height = frameImg.height;

      userImg.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Define safe area inside frame
        const padding = 60;
        const availableWidth = canvas.width - padding * 2;
        const availableHeight = canvas.height - padding * 2;

        // Maintain aspect ratio
        const scale = Math.min(
          availableWidth / userImg.width,
          availableHeight / userImg.height,
        );

        const drawWidth = userImg.width * scale;
        const drawHeight = userImg.height * scale;

        // Center the image
        const x = (canvas.width - drawWidth) / 2;
        const y = (canvas.height - drawHeight) / 2;

        ctx.drawImage(userImg, x, y, drawWidth, drawHeight);

        // Draw frame on top
        ctx.drawImage(frameImg, 0, 0, canvas.width, canvas.height);
      };
    };
  }, [userImage, frameImage, canvasRef]);

  return (
    <div className="border rounded-xl p-4 bg-gray-50">
      <canvas ref={canvasRef} className="max-w-full h-auto" />
    </div>
  );
}
