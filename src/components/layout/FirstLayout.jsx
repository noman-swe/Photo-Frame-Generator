import { useRef, useState } from "react";
import ImageUploader from "../ImageUploader";
import FrameSelector from "../FrameSelector";
import PreviewCanvas from "../PreviewCanvas";

export default function FirstLayout() {
  const [userImage, setUserImage] = useState(null);
  const [selectedFrame, setSelectedFrame] = useState(null);
  const canvasRef = useRef(null);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Photo Frame Generator
      </h1>

      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-4xl">
        <ImageUploader setUserImage={setUserImage} />

        <FrameSelector
          onSelect={setSelectedFrame}
          selectedFrame={selectedFrame}
        />

        <div className="flex justify-center my-6">
          <PreviewCanvas
            canvasRef={canvasRef}
            userImage={userImage}
            frameImage={selectedFrame}
          />
        </div>

        {userImage && selectedFrame && (
          <div className="flex justify-center">
            <DownloadButton canvasRef={canvasRef} />
          </div>
        )}
      </div>
    </div>
  );
}
