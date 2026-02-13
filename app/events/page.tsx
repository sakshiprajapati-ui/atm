"use client";

import React from "react";
import HeroBanner from "./herobanner";
import BigAboutText from "@/components/custom/big-about-text/big-about-text";
const page = () => {
  return (
    <div>
      <HeroBanner />
      <BigAboutText />
    </div>
  );
};

export default page;
