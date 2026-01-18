import React from "react";

export default function DownloadButton({ canvasRef }) {
  const downloadImage = () => {
    const link = document.createElement("a");
    link.download = "framed-photo.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  return (
    <button
      onClick={downloadImage}
      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      Download Image
    </button>
  );
}
