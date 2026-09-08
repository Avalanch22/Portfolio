'use client';

import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

const CONSTANTS = {
  itemSize: 44,
  containerSize: 250,
  openStagger: 0.025,
  closeStagger: 0.035
};

const STYLES: Record<string, Record<string, string>> = {
  trigger: {
    container:
      'rounded-full flex items-center bg-neutral-900/90 hover:bg-neutral-800 text-white justify-center cursor-pointer outline-none ring-0 border border-white/20 hover:border-blue-400/80 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_22px_rgba(59,130,246,0.45)] backdrop-blur-md transition-all duration-200 z-[1002]',
    active:
      'bg-blue-600 border-blue-400 text-white shadow-[0_0_25px_rgba(59,130,246,0.75)]'
  },
  item: {
    container:
      'rounded-full flex items-center justify-center bg-neutral-900 hover:bg-blue-600 text-white hover:text-white border border-white/20 hover:border-blue-400 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:shadow-[0_0_22px_rgba(59,130,246,0.5)] cursor-pointer transition-colors duration-150',
    label:
      'text-xs font-semibold tracking-wide text-white bg-neutral-950/95 px-3 py-1 rounded-full border border-blue-500/50 shadow-[0_4px_25px_rgba(0,0,0,0.9),0_0_12px_rgba(59,130,246,0.4)] whitespace-nowrap absolute right-full top-1/2 -translate-y-1/2 mr-3 pointer-events-none z-[10000]'
  }
};

const pointOnCircle = (i: number, n: number, r: number, cx = 0, cy = 0) => {
  const theta = (2 * Math.PI * i) / n - Math.PI / 2;
  const x = cx + r * Math.cos(theta);
  const y = cy + r * Math.sin(theta);
  return { x, y };
};

// Generous corner arc: spans from 175° down to 80° with ample ~24px spacing between items
const pointOnCornerCircle = (
  i: number,
  n: number,
  r: number,
  startAngle = (175 * Math.PI) / 180, // 175 deg (left, comfortably y > 0)
  endAngle = (80 * Math.PI) / 180      // 80 deg (down and slightly inward)
) => {
  if (n <= 1) return { x: -r, y: 35 };
  const step = (endAngle - startAngle) / (n - 1);
  const theta = startAngle + i * step;
  const x = r * Math.cos(theta);
  const y = r * Math.sin(theta);
  return { x, y };
};

export interface CircleMenuItem {
  label: string;
  icon: React.ReactNode;
  href: string;
}

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  index: number;
  totalItems: number;
  isOpen: boolean;
  mode?: 'center' | 'corner';
  radius?: number;
  onItemClick?: (e: React.MouseEvent, href: string) => void;
}

const MenuItem = ({
  icon,
  label,
  href,
  index,
  totalItems,
  isOpen,
  mode = 'corner',
  radius = 165,
  onItemClick
}: MenuItemProps) => {
  const { x, y } =
    mode === 'corner'
      ? pointOnCornerCircle(index, totalItems, radius)
      : pointOnCircle(index, totalItems, radius);

  const [hovering, setHovering] = useState(false);

  return (
    <motion.div
      animate={{
        x: isOpen ? x : 0,
        y: isOpen ? y : 0,
        opacity: isOpen ? 1 : 0,
        scale: isOpen ? 1 : 0.3
      }}
      whileHover={{
        scale: 1.12,
        transition: { duration: 0.12 }
      }}
      transition={{
        delay: isOpen
          ? index * CONSTANTS.openStagger
          : (totalItems - index - 1) * CONSTANTS.closeStagger,
        type: 'spring',
        stiffness: 450,
        damping: 28,
        mass: 0.8
      }}
      className={cn(
        'absolute rounded-full flex items-center justify-center',
        isOpen ? 'pointer-events-auto' : 'pointer-events-none'
      )}
      style={{
        left: '50%',
        top: '50%',
        marginLeft: -(CONSTANTS.itemSize / 2),
        marginTop: -(CONSTANTS.itemSize / 2),
        width: CONSTANTS.itemSize,
        height: CONSTANTS.itemSize,
        zIndex: hovering ? 10000 : 1002 + (totalItems - index),
        willChange: 'transform, opacity'
      }}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onItemClick && onItemClick(e, href);
        }}
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onTouchStart={() => setHovering(true)}
        onTouchEnd={() => setTimeout(() => setHovering(false), 1200)}
        className={cn(
          STYLES.item.container,
          'w-full h-full relative flex items-center justify-center'
        )}
        aria-label={label}
      >
        {icon}

        {/* Label Tooltip to the LEFT in free open space */}
        <AnimatePresence>
          {hovering && (
            <motion.span
              initial={{ opacity: 0, x: 8, scale: 0.85 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.85 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className={STYLES.item.label}
            >
              {label}
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </motion.div>
  );
};

interface MenuTriggerProps {
  setIsOpen: (isOpen: boolean) => void;
  isOpen: boolean;
  itemsLength: number;
  closeAnimationCallback: () => void;
  openIcon?: React.ReactNode;
  closeIcon?: React.ReactNode;
}

const MenuTrigger = ({
  setIsOpen,
  isOpen,
  itemsLength,
  closeAnimationCallback,
  openIcon,
  closeIcon
}: MenuTriggerProps) => {
  const animate = useAnimationControls();
  const shakeAnimation = useAnimationControls();

  const scaleTransition = Array.from({ length: itemsLength - 1 })
    .map((_, index) => index + 1)
    .reduce((acc, _, index) => {
      const increasedValue = index * 0.15;
      acc.push(1 + increasedValue);
      return acc;
    }, [] as number[]);

  const closeAnimation = async () => {
    shakeAnimation.start({
      translateX: [0, 2, -2, 0, 2, -2, 0],
      transition: {
        duration: CONSTANTS.closeStagger,
        ease: 'linear',
        repeat: Infinity,
        repeatType: 'loop'
      }
    });

    for (let i = 0; i < scaleTransition.length; i++) {
      await animate.start({
        height: Math.min(
          CONSTANTS.itemSize * scaleTransition[i],
          CONSTANTS.itemSize + CONSTANTS.itemSize / 2
        ),
        width: Math.min(
          CONSTANTS.itemSize * scaleTransition[i],
          CONSTANTS.itemSize + CONSTANTS.itemSize / 2
        ),
        backgroundColor: `color-mix(in srgb, #3b82f6 ${Math.max(
          100 - i * 15,
          30
        )}%, #171717)`,
        transition: {
          duration: CONSTANTS.closeStagger / 2,
          ease: 'linear'
        }
      });
      if (i !== scaleTransition.length - 1) {
        await new Promise((resolve) => setTimeout(resolve, CONSTANTS.closeStagger * 1000));
      }
    }

    shakeAnimation.stop();
    shakeAnimation.start({
      translateX: 0,
      transition: {
        duration: 0
      }
    });

    animate.start({
      height: CONSTANTS.itemSize,
      width: CONSTANTS.itemSize,
      backgroundColor: 'rgba(23, 23, 23, 0.9)',
      transition: {
        duration: 0.1,
        ease: 'backInOut'
      }
    });
  };

  return (
    <motion.div animate={shakeAnimation} className="relative z-[1002]">
      <motion.button
        type="button"
        animate={animate}
        style={{
          height: CONSTANTS.itemSize,
          width: CONSTANTS.itemSize,
          willChange: 'transform'
        }}
        className={cn(STYLES.trigger.container, isOpen && STYLES.trigger.active)}
        onClick={(e) => {
          e.stopPropagation();
          if (isOpen) {
            setIsOpen(false);
            closeAnimationCallback();
            closeAnimation();
          } else {
            setIsOpen(true);
          }
        }}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="menu-close"
              initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              {closeIcon}
            </motion.span>
          ) : (
            <motion.span
              key="menu-open"
              initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            >
              {openIcon}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
};

export interface CircleMenuProps {
  items: CircleMenuItem[];
  openIcon?: React.ReactNode;
  closeIcon?: React.ReactNode;
  mode?: 'center' | 'corner';
  radius?: number;
  className?: string;
}

const CircleMenu = ({
  items,
  openIcon = <Menu size={20} className="text-white" />,
  closeIcon = <X size={20} className="text-white" />,
  mode = 'corner',
  radius = 165,
  className
}: CircleMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [responsiveRadius, setResponsiveRadius] = useState(radius);
  const animate = useAnimationControls();
  const menuRef = useRef<HTMLDivElement>(null);

  // Responsive radius for mobile screens so it stays comfortably inside viewport
  useEffect(() => {
    const updateRadius = () => {
      if (typeof window !== 'undefined') {
        if (window.innerWidth < 480) {
          setResponsiveRadius(Math.min(radius, 130));
        } else if (window.innerWidth < 640) {
          setResponsiveRadius(Math.min(radius, 145));
        } else {
          setResponsiveRadius(radius);
        }
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, [radius]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const closeAnimationCallback = async () => {
    if (mode === 'center') {
      await animate.start({
        rotate: -360,
        filter: 'blur(1px)',
        transition: {
          duration: CONSTANTS.closeStagger * (items.length + 2),
          ease: 'linear'
        }
      });
      await animate.start({
        rotate: 0,
        filter: 'blur(0px)',
        transition: {
          duration: 0
        }
      });
    } else {
      await animate.start({
        scale: [1, 0.96, 1],
        transition: {
          duration: CONSTANTS.closeStagger * (items.length + 1),
          ease: 'easeInOut'
        }
      });
    }
  };

  const router = useRouter();

  const handleItemClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
    if (href.startsWith('#')) {
      const targetId = href.substring(1);
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', window.location.pathname);
      } else {
        router.push(`/${href}`);
      }
    } else {
      router.push(href);
    }
  };

  return (
    <>
      {/* Dimmed backdrop when menu is open */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[1001] bg-black/50"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <div
        ref={menuRef}
        className={cn(
          'relative flex items-center justify-center',
          mode === 'center' ? 'place-self-center' : '',
          className
        )}
        style={{
          width: mode === 'center' ? CONSTANTS.containerSize : CONSTANTS.itemSize,
          height: mode === 'center' ? CONSTANTS.containerSize : CONSTANTS.itemSize
        }}
      >
        <MenuTrigger
          setIsOpen={setIsOpen}
          isOpen={isOpen}
          itemsLength={items.length}
          closeAnimationCallback={closeAnimationCallback}
          openIcon={openIcon}
          closeIcon={closeIcon}
        />

        <motion.div
          animate={animate}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1002] pointer-events-none"
          style={{
            width: 0,
            height: 0
          }}
        >
          {items.map((item, index) => (
            <MenuItem
              key={`menu-item-${index}`}
              icon={item.icon}
              label={item.label}
              href={item.href}
              index={index}
              totalItems={items.length}
              isOpen={isOpen}
              mode={mode}
              radius={responsiveRadius}
              onItemClick={handleItemClick}
            />
          ))}
        </motion.div>
      </div>
    </>
  );
};

export { CircleMenu };
export default CircleMenu;
