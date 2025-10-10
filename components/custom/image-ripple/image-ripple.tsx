"use client";

import dynamic from "next/dynamic";
const Scene = dynamic(() => import("./scene"), {
  loading: () => (
    <div
      role="status"
      className="flex w-full h-screen justify-center items-center"
    >
      <span className="sr-only">Loading...</span>
    </div>
  ),
});

export default function Home() {
  return (
    <>
      <Scene />
    </>
  );
}
