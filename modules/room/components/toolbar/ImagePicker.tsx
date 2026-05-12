import { useEffect } from "react";

import { ImagePlus } from "lucide-react";

import { optimizeImage } from "@/common/lib/optimizeImage";

import { useMoveImage } from "../../hooks/useMoveImage";

const ImagePicker = () => {
  const { setMoveImage } = useMoveImage();

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (items) {
        // eslint-disable-next-line no-restricted-syntax
        for (const item of items) {
          if (item.type.includes("image")) {
            const file = item.getAsFile();
            if (file)
              optimizeImage(file, (uri) => setMoveImage({ base64: uri }));
          }
        }
      }
    };

    document.addEventListener("paste", handlePaste);

    return () => {
      document.removeEventListener("paste", handlePaste);
    };
  }, [setMoveImage]);

  const handleImageInput = () => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.click();

    fileInput.addEventListener("change", () => {
      if (fileInput && fileInput.files) {
        const file = fileInput.files[0];
        optimizeImage(file, (uri) => setMoveImage({ base64: uri }));
      }
    });
  };

  return (
    <div className="group relative">
      <button className="btn-icon hover:text-white" onClick={handleImageInput}>
        <ImagePlus className="h-4 w-4" />
      </button>
      <span className="absolute left-full top-1/2 ml-3 hidden -translate-y-1/2 rounded-lg bg-secondary px-2.5 py-1 text-xs font-semibold text-white shadow-xl border border-white/10 group-hover:block whitespace-nowrap z-50">
        Insert Image
      </span>
    </div>
  );
};

export default ImagePicker;
