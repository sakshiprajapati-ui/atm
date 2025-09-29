"use client";

import MetallicPaint, { parseLogoImage } from "@/components/MetallicPaint";
import { useState, useEffect } from "react";

// replace with your own SVG
import logo from "./black-logo.svg";

const Component = () => {
  const [imageData, setImageData] = useState<ImageData | null>(null);
  const [placeholder, setPlaceholder] = useState<ImageData | null>(null);

  // Create a browser-only 1x1 placeholder ImageData
  useEffect(() => {
    if (typeof window !== "undefined" && !placeholder) {
      setPlaceholder(new ImageData(1, 1));
    }
  }, [placeholder]);

  useEffect(() => {
    async function loadDefaultImage() {
      try {
        const response = await fetch(logo);
        const blob = await response.blob();
        const file = new File([blob], "default.png", { type: blob.type });

        const parsedData = await parseLogoImage(file);
        setImageData(parsedData?.imageData ?? null);
      } catch (err) {
        console.error("Error loading default image:", err);
      }
    }

    loadDefaultImage();
  }, []);

  // Render nothing until we at least have a placeholder
  if (!placeholder) {
    return <div style={{ width: "100%", height: "100vh" }} />;
  }

  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <MetallicPaint
        // Always pass ImageData — either actual or placeholder
        imageData={imageData ?? placeholder}
        params={{
          edge: 2,
          patternBlur: 0.005,
          patternScale: 2,
          refraction: 0.015,
          speed: 0.3,
          liquid: 0.07,
        }}
      />
    </div>
  );
};

export default Component;
