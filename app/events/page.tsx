import React from "react";
import HeroBanner from "./herobanner";
import CardSwap from "@/components/custom/CardSwap/CardSwap";

const page = () => {
  return (
    <div>
      <HeroBanner />
      <div className="max-w-full">
        <CardSwap />
      </div>
    </div>
  );
};

export default page;
