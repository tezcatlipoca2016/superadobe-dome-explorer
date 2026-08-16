/*
 * DESIGN: Desert Modernism — Editorial visual gallery with category filtering
 * PALETTE: Sandstone, terracotta, charcoal, cream
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Layers, Sun, Hammer, Home } from 'lucide-react';

const galleryItems = [
  {
    id: 'g1',
    title: 'Complete 22-Dome Complex',
    category: 'Completed',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/01_aerial_view_TalkiKalli_0e4923a5.webp',
    description: 'Aerial view of the full complex situated on a 1-hectare lot with beach access and integrated landscaping.',
  },
  {
    id: 'g2',
    title: 'Dome Cluster Detail',
    category: 'Construction',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/pasted_file_sCdcMZ_image_d1152382.png',
    description: 'Close-up cluster showcasing catenary arch geometry, earth-filled walls, and arched passageways.',
  },
  {
    id: 'g3',
    title: 'Interior Catenary Ceiling',
    category: 'Interior',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663029268014/Fc7vDNid5GZLT5Rb68PKsM/dome-interior-YQHjziPTaEhpitSzx3Qrd2.webp',
    description: 'Interior view showing curved earth-plastered ceiling, natural light oculus, and structural finish.',
  },
  {
    id: 'g4',
    title: 'Foundation & Rubble Trench',
    category: 'Construction',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f724d?auto=format&fit=crop&w=1200&q=80',
    description: 'Initial site work and rubble trench foundation providing drainage and earthquake stability.',
  },
  {
    id: 'g5',
    title: 'Earthbag & Barbed Wire Layering',
    category: 'Construction',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    description: 'Laying polypropylene tubes filled with on-site earth and interleaving 4-point barbed wire reinforcement.',
  },
  {
    id: 'g6',
    title: 'Plaster & Finishing Phase',
    category: 'Interior',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'Applying earth-lime plaster finishes and custom wooden door frames within the arched portals.',
  },
];

const categories = ['All', 'Completed', 'Construction', 'Interior'];

export default function VisualGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<typeof galleryItems[0] | null>(null);

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-4">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all rounded-sm ${
              activeCategory === category
                ? 'bg-sandstone text-background font-medium'
                : 'bg-card text-muted-foreground hover:text-foreground border border-border'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="group relative bg-card border border-border overflow-hidden rounded-sm cursor-pointer shadow-sm hover:border-sandstone/60 transition-all"
            onClick={() => setSelectedImage(item)}
          >
            <div className="aspect-[4/3] overflow-hidden bg-secondary">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-2 bg-sandstone text-background px-4 py-2 font-mono text-xs uppercase tracking-wider">
                  <Eye size={14} /> View detail
                </span>
              </div>
            </div>
            <div className="p-4">
              <div className="font-mono text-[10px] text-terracotta tracking-widest uppercase mb-1">{item.category}</div>
              <h4 className="font-display text-lg text-foreground">{item.title}</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-card border border-border max-w-4xl w-full rounded-sm overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative aspect-[16/9] bg-secondary">
                <img src={selectedImage.image} alt={selectedImage.title} className="w-full h-full object-cover" />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background text-foreground p-2 rounded-sm border border-border font-mono text-xs"
                >
                  ✕ CLOSE
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <div className="font-mono text-xs text-terracotta tracking-widest uppercase mb-1">{selectedImage.category}</div>
                <h3 className="font-display text-2xl text-foreground">{selectedImage.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
