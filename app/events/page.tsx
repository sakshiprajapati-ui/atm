"use client";

import React from "react";
import HeroBanner from "./herobanner";
import CardSwap from "@/components/custom/CardSwap/CardSwap";
import BigAboutText from "@/components/custom/big-about-text/big-about-text";
import ImageRipple from "@/components/custom/image-ripple/image-ripple";
const page = () => {
  return (
    <div>
      <HeroBanner />
      <BigAboutText />
      <ImageRipple />
    </div>
  );
};

export default page;
