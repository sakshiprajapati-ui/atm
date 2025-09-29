import React from "react";
import HeroBanner from "./herobanner";
import CardSwap from "@/components/custom/CardSwap/CardSwap";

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
    </div>
  );
};

export default page;
