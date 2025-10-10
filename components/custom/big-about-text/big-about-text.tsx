"use client";
import { TimelineContent } from "./timeline-animation";
import { Zap } from "lucide-react";
import { useRef } from "react";
import Link from "next/link";

export default function AboutSection2() {
  const heroRef = useRef<HTMLDivElement>(null);
  const revealVariants = {
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 1.5,
        duration: 0.7,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: 40,
      opacity: 0,
    },
  };
  const textVariants = {
    visible: (i: number) => ({
      filter: "blur(0px)",
      opacity: 1,
      transition: {
        delay: i * 0.3,
        duration: 0.7,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      opacity: 0,
    },
  };
  return (
    <section className="py-16 px-4 bg-gray-50 ">
      <div className="max-w-5xl mx-auto" ref={heroRef}>
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Right side - Content */}
          <div className="flex-1">
            <TimelineContent
              as="h1"
              animationNum={0}
              timelineRef={heroRef}
              customVariants={revealVariants}
              className="sm:text-2xl text-xl md:text-4xl !leading-[110%] font-semibold text-gray-900 mb-8"
            >
              We are{" "}
              <TimelineContent
                as="span"
                animationNum={1}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="text-blue-600 border-2 border-blue-500 inline-block h-[30px] xl:h-13 border-dotted px-2"
              >
                rethinking
              </TimelineContent>{" "}
              wesbsites to be more reliable and always you-first. Our goal is to
              continually raise the bar and{" "}
              <TimelineContent
                as="span"
                animationNum={2}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="text-orange-600 border-2 border-orange-500 inline-block h-[30px] xl:h-13 border-dotted px-2"
              >
                challenge
              </TimelineContent>{" "}
              how things could{" "}
              <TimelineContent
                as="span"
                animationNum={3}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="text-green-600 border-2 border-green-500 inline-block h-[30px] xl:h-13 border-dotted px-2"
              >
                work for you.
              </TimelineContent>
            </TimelineContent>

            <div className="mt-12 flex gap-2 justify-between">
              <TimelineContent
                as="div"
                animationNum={4}
                timelineRef={heroRef}
                customVariants={textVariants}
                className="mb-4 sm:text-xl text-xs"
              >
                <div className="text-2xl font-medium text-gray-900 mb-1 capitalize">
                  Ankush Tripathi
                </div>
                <div className=" text-gray-600  ">Founder, ATMNC</div>
              </TimelineContent>

              <Link href="/about" className="mr-8">
                <TimelineContent
                  as="button"
                  animationNum={5}
                  timelineRef={heroRef}
                  customVariants={textVariants}
                  className="bg-black gap-2 font-medium  text-white h-12 px-4 text-sm inline-flex items-center cursor-pointer"
                >
                  <Zap fill="white" size={16} />
                  About ATM
                </TimelineContent>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
