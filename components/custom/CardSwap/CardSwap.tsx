"use client";

import React from "react";
import CardSwap, { Card } from "@/components/CardSwap";
import Image from "next/image";

const Moduletest = () => {
  return (
    <div className="block">
      <div style={{ height: "500px", width: "80%", position: "relative" }}>
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={3000}
          pauseOnHover={false}
        >
          <Card className="border-0">
            <Image
              src="/portfolio/atm.png"
              alt=""
              height="1920"
              width="1080"
              className="rounded-xl"
            />
          </Card>
          <Card className="border-0">
            <Image
              src="/portfolio/atm.png"
              alt=""
              height="1920"
              width="1080"
              className="rounded-xl"
            />
          </Card>
          <Card className="border-0">
            <Image
              src="/portfolio/atm.png"
              alt=""
              height="1920"
              width="1080"
              className="rounded-xl"
            />
          </Card>
        </CardSwap>
      </div>
    </div>
  );
};

export default Moduletest;
