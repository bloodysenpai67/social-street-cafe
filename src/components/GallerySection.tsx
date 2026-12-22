import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/cafeData';
import { PictureImage } from './PictureImage';

type GalleryFilter = 'all' | 'kitchen' | 'drinks' | 'space';

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  const openLightbox = (item: GalleryItem) => {
    setActiveItem(item);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setActiveItem(null);
  };

  return (
    <section
      id="gallery"
      tabIndex={-1}
      className="py-20 sm:py-24 lg:py-28 bg-[#FAF6F0] text-[#1F140E]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2D5C5]">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-[#B86B2B] mb-3">
              Visual Editorial
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#1F140E] leading-[1.08]">
              Inside the Table &amp; Glass
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery items">
            {[
              { id: 'all', label: 'Everything' },
              { id: 'kitchen', label: 'Kitchen' },
              { id: 'drinks', label: 'Cold Coffee & Mocktails' },
              { id: 'space', label: 'Café Ambience' },
            ].map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setFilter(tab.id as GalleryFilter)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#1C130E] text-[#FAF6F0]'
                      : 'bg-[#F2EADF] text-[#3D291E] hover:bg-[#E5D7C5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Responsive Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className={`group relative rounded-2xl overflow-hidden bg-[#291B14] ${
                filter === 'all' ? item.spanClass : 'md:col-span-6 lg:col-span-4'
              }`}
            >
              <button
                type="button"
                onClick={() => openLightbox(item)}
                aria-label={`Inspect ${item.title} photograph`}
                className={`relative block w-full text-left overflow-hidden cursor-pointer ${
                  filter === 'all' ? item.aspectClass : 'aspect-[4/3]'
                }`}
              >
                <PictureImage
                  asset={item.image}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  lazy
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#170F0A]/85 via-[#170F0A]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1C130E]/70 backdrop-blur-xs border border-white/20 text-[#FAF6F0] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>

                <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#FAF6F0]">
                  <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#E7A36B] font-medium mb-1">
                    {item.categoryLabel}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#E9DDD0]/90 max-w-md">
                    {item.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Accessible Native Modal Lightbox */}
      <dialog
        ref={dialogRef}
        aria-label={activeItem ? activeItem.title : 'Gallery preview'}
        onClose={() => setActiveItem(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        className="editorial-dialog m-auto w-[min(92vw,56rem)] rounded-3xl bg-[#1C130E] text-[#FAF6F0] p-0 border border-white/15 shadow-2xl overflow-hidden"
      >
        {activeItem && (
          <div className="flex flex-col">
            <div className="relative bg-[#140D09] max-h-[72dvh] overflow-hidden flex items-center justify-center">
              <PictureImage
                asset={activeItem.image}
                sizes="(max-width: 768px) 92vw, 896px"
                lazy={false}
                className="w-full max-h-[72dvh] object-contain"
              />
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo preview"
                autoFocus
                className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#1C130E]/85 border border-white/20 text-[#FAF6F0] flex items-center justify-center hover:bg-[#D96B27] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E7A36B] font-medium">
                  {activeItem.categoryLabel}
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#FAF6F0]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#D7C4B2]">{activeItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="self-start sm:self-center shrink-0 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-[#FAF6F0] hover:bg-white/10 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
