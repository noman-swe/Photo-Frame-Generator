import React from "react";

const frames = [
  "/frames/frame1.png",
  "/frames/frame2.png",
  "/frames/frame3.png",
  "/frames/frame4.png",
];

export default function FrameSelector({ onSelect, selectedFrame }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold mb-3">Select a Frame</h2>
      <div className="flex gap-4 flex-wrap">
        {frames.map((frame, index) => (
          <img
            key={index}
            src={frame}
            alt={`Frame ${index + 1}`}
            onClick={() => onSelect(frame)}
            className={`w-24 h-24 object-cover cursor-pointer rounded-lg border-2 transition ${
              selectedFrame === frame
                ? "border-blue-600"
                : "border-transparent hover:border-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
