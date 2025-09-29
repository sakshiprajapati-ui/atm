import React from "react";
import HeroBanner from "./herobanner";
import CardSwap from "@/components/custom/CardSwap/CardSwap";
import MetallicPaintTest from "@/components/custom/MetallicPaint/MetallicPaint";
const page = () => {
  return (
    <div>
      <HeroBanner />
      <div className="">
        <CardSwap />
      </div>
      <div className="hidden">
        <CardSwap />
      </div>
      <div className="hidden">
        <MetallicPaintTest />
      </div>
    </div>
  );
};

export default page;
