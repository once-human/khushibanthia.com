"use client";

import { motion } from "framer-motion";
import { Star, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseleave", handleMouseLeave);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Cursor Trail Effect */}
      <motion.div
        className="fixed w-4 h-4 bg-white/20 rounded-full pointer-events-none z-50"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
        }}
        animate={{
          scale: isHovering ? [1, 1.5, 1] : 1,
          opacity: isHovering ? [0.2, 0.6, 0.2] : 0.2,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Magnetic Grid Background */}
      <div className="absolute inset-0">
        {Array.from({ length: 150 }).map((_, i) => {
          const row = Math.floor(i / 15);
          const col = i % 15;
          const x = (col * 100) + 50;
          const y = (row * 100) + 50;
          
          const distance = Math.sqrt(
            Math.pow(mousePosition.x - x, 2) + Math.pow(mousePosition.y - y, 2)
          );
          
          // Increased interaction radius for more stars
          const isNearby = distance < 300; // Increased from 200px to 300px
          const isVeryClose = distance < 150; // New zone for stronger effects
          
          // Calculate pull effect for nearby stars
          let pullX = 0;
          let pullY = 0;
          let scale = 0.4; // Base scale
          let opacity = 0.22; // Base opacity - always visible
          let rotation = 0; // Add rotation effect
          
          if (isNearby) {
            // Calculate pull direction toward cursor
            const pullStrength = Math.max(0, (300 - distance) / 300);
            const pullAmount = pullStrength * 20; // Increased from 8px to 20px max pull
            
            pullX = (mousePosition.x - x) * (pullAmount / distance);
            pullY = (mousePosition.y - y) * (pullAmount / distance);
            
            // Enhanced scale effect with more dramatic changes
            if (isVeryClose) {
              scale = 0.4 + (pullStrength * 1.2); // Scale from 0.4 to 1.6 for very close stars
              opacity = 0.22 + (pullStrength * 0.7); // Brighten up to 0.92 opacity
              rotation = pullStrength * 360; // Full rotation effect
            } else {
              scale = 0.4 + (pullStrength * 0.6); // Scale from 0.4 to 1.0 for nearby stars
              opacity = 0.22 + (pullStrength * 0.4); // More brightness increase
              rotation = pullStrength * 180; // Half rotation for farther stars
            }
          }

          return (
            <motion.div
              key={i}
              className="absolute w-2 h-2"
              style={{
                left: x,
                top: y,
                transform: "translate(-50%, -50%)",
              }}
              animate={{
                x: pullX,
                y: pullY,
                scale: scale,
                opacity: opacity,
                rotate: rotation,
              }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 15,
                mass: 0.6,
              }}
            >
              {isVeryClose && isNearby ? (
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Sparkles className="w-full h-full text-yellow-300 fill-yellow-300" />
                </motion.div>
              ) : (
                <Star className="w-full h-full text-white fill-white" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="flex items-center gap-8">
          {/* Profile Picture */}
          <div className="w-32 h-32 rounded-full border-2 border-gray-300 overflow-hidden">
            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
              <span className="text-4xl font-bold text-gray-400">KB</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-4">
            {/* Name */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2 backdrop-blur-sm">
              <h1 className="text-2xl font-semibold text-white">Khushi Banthia</h1>
            </div>

            {/* Title */}
            <div className="bg-gray-900/50 border border-gray-700 rounded-lg px-4 py-2 backdrop-blur-sm">
              <p className="text-white">Product Designer | MIT ID | Ex- HDFC Bank</p>
            </div>

            {/* Resume Button */}
            <button className="bg-gray-900 border border-gray-700 rounded-lg px-6 py-2 text-white hover:bg-gray-800 transition-colors">
              Resume
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
