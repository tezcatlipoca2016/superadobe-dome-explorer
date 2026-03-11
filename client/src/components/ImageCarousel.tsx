/*
 * DESIGN: Desert Modernism — Smooth transitions, earth tones, minimal controls
 * Image carousel with auto-play, manual navigation, and indicator dots
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselImage {
  src: string;
  alt: string;
  caption: string;
}

interface ImageCarouselProps {
  images: CarouselImage[];
  autoPlayInterval?: number;
}

export default function ImageCarousel({ images, autoPlayInterval = 5000 }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay || images.length === 0) return;

    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isAutoPlay, autoPlayInterval, images.length]);

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + images.length) % images.length);
    setIsAutoPlay(false);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % images.length);
    setIsAutoPlay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  if (images.length === 0) return null;

  return (
    <div className="relative w-full bg-card border border-border rounded-sm overflow-hidden group">
      {/* Image container */}
      <div className="relative aspect-video overflow-hidden bg-secondary">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentIndex}
            src={images[currentIndex].src}
            alt={images[currentIndex].alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent pointer-events-none" />

        {/* Navigation buttons */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-sm bg-background/70 hover:bg-background text-foreground transition-all opacity-0 group-hover:opacity-100"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-sm bg-background/70 hover:bg-background text-foreground transition-all opacity-0 group-hover:opacity-100"
              aria-label="Next image"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        {/* Caption */}
        {images[currentIndex].caption && (
          <motion.div
            key={`caption-${currentIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-0 left-0 right-0 p-4 text-foreground"
          >
            <p className="text-sm font-mono">{images[currentIndex].caption}</p>
          </motion.div>
        )}

        {/* Image counter */}
        <div className="absolute top-4 right-4 px-3 py-1 rounded-sm bg-background/70 text-foreground text-xs font-mono">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Indicator dots */}
      {images.length > 1 && (
        <div className="flex items-center justify-center gap-2 p-4 bg-card">
          {images.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-sandstone'
                  : 'w-2 bg-muted-foreground/40 hover:bg-muted-foreground/60'
              }`}
              whileHover={{ scale: 1.2 }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Auto-play toggle */}
      {images.length > 1 && (
        <div className="absolute bottom-4 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className="px-2 py-1 text-xs font-mono bg-background/70 hover:bg-background text-foreground rounded-sm transition-colors"
          >
            {isAutoPlay ? 'Pause' : 'Play'}
          </button>
        </div>
      )}
    </div>
  );
}
