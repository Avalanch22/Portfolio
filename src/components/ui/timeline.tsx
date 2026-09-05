"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export interface TimelineProps {
  data: TimelineEntry[];
  title?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
}

export const Timeline = ({
  data,
  title,
  description,
  className = "",
}: TimelineProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setHeight(rect.height);
      }
    };

    updateHeight();

    const resizeObserver = new ResizeObserver(() => {
      updateHeight();
    });

    if (ref.current) {
      resizeObserver.observe(ref.current);
    }

    window.addEventListener("resize", updateHeight);
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className={`w-full bg-transparent font-sans ${className}`}
      ref={containerRef}
    >
      {(title || description) && (
        <div className="w-full mb-8 md:mb-12">
          {title}
          {description}
        </div>
      )}

      <div ref={ref} className="relative w-full pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-28 md:gap-8 lg:gap-12"
          >
            {/* Sticky Timeline node and year */}
            <div className="sticky flex flex-col md:flex-row z-30 items-center top-28 md:top-36 self-start w-10 sm:w-12 md:w-48 lg:w-64 shrink-0">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-[#0a0a0a] border border-neutral-800 flex items-center justify-center shadow-[0_0_15px_rgba(59,130,246,0.25)]">
                <div className="h-4 w-4 rounded-full bg-blue-500/20 border border-blue-400 p-2 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
              </div>
              <h3 className="hidden md:block text-lg md:pl-20 md:text-2xl lg:text-3xl font-bold text-neutral-400 font-syncopate tracking-wider">
                {item.title}
              </h3>
            </div>

            {/* Content card aligning to right edge */}
            <div className="relative pl-4 sm:pl-6 md:pl-4 pr-0 w-full min-w-0">
              <h3 className="md:hidden block text-xl mb-4 text-left font-bold text-neutral-200 font-syncopate tracking-wide">
                {item.title}
              </h3>
              {item.content}
            </div>
          </div>
        ))}

        {/* Animated Light Beam Line */}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-800 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full shadow-[0_0_12px_rgba(59,130,246,0.9)]"
          />
        </div>
      </div>
    </div>
  );
};
