import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface MediaItem {
  url: string;
  type: 'image' | 'video';
}

interface Props {
  items: MediaItem[];
}

export default function MediaCarousel({ items }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items]);

  return (
    <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-lg">
      <AnimatePresence mode="wait">
        <motion.div
          key={items[index].url}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 w-full h-full"
        >
          {items[index].type === 'video' ? (
            <video src={items[index].url} autoPlay muted loop playsInline className="w-full h-full object-cover" />
          ) : (
            <img src={items[index].url} className="w-full h-full object-cover" />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
