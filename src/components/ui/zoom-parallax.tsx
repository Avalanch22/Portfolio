'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

export interface ZoomParallaxItem {
  src: string;
  alt?: string;
  title?: string;
  category?: string;
}

export interface ZoomParallaxProps {
  /** Array of images to be displayed in the parallax effect (up to 7 images) */
  images: ZoomParallaxItem[];
  className?: string;
}

export function ZoomParallax({ images, className = '' }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4], { clamp: true });
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5], { clamp: true });
  const scale6 = useTransform(scrollYProgress, [0, 1], [1, 6], { clamp: true });
  const scale8 = useTransform(scrollYProgress, [0, 1], [1, 8], { clamp: true });
  const scale9 = useTransform(scrollYProgress, [0, 1], [1, 9], { clamp: true });

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];

  return (
    <div ref={container} className={`relative h-[250vh] ${className}`}>
      {/* Isolated compositor layer with paint containment to prevent unpin repaints */}
      <div
        className="sticky top-0 h-screen overflow-hidden flex items-center justify-center isolate"
        style={{ contain: 'paint' }}
      >
        {images.map(({ src, alt, title, category }, index) => {
          const scale = scales[index % scales.length];

          return (
            <motion.div
              key={index}
              style={{
                scale,
                willChange: 'transform',
                transform: 'translateZ(0)',
              }}
              className={`absolute top-0 flex h-full w-full items-center justify-center pointer-events-none ${
                index === 1
                  ? '[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]'
                  : ''
              } ${
                index === 2
                  ? '[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]'
                  : ''
              } ${
                index === 3
                  ? '[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]'
                  : ''
              } ${
                index === 4
                  ? '[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]'
                  : ''
              } ${
                index === 5
                  ? '[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]'
                  : ''
              } ${
                index === 6
                  ? '[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]'
                  : ''
              }`}
            >
              {/* Opaque hardware-accelerated card container without recursive backdrop-blur overhead */}
              <div
                className="relative h-[25vh] w-[25vw] rounded-2xl overflow-hidden border border-white/15 bg-neutral-900 shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
                style={{ transform: 'translateZ(0)', willChange: 'transform' }}
              >
                <Image
                  src={src || '/placeholder.svg'}
                  alt={alt || `Parallax project ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 50vw, 35vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                {title && (
                  <div className="absolute bottom-2.5 left-3 right-3 text-left pointer-events-none">
                    {category && (
                      <span className="block text-[10px] sm:text-xs uppercase tracking-wider font-semibold text-blue-400">
                        {category}
                      </span>
                    )}
                    <span className="block text-xs sm:text-sm md:text-base font-bold text-white truncate drop-shadow">
                      {title}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default ZoomParallax;
