/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Crown,
  Tv,
  Waves,
  Coffee,
  Wine,
  Wifi,
  Utensils,
  Flame,
  Car,
  Music,
  Gift,
  Wind,
  Shield,
  Heart,
  Sparkles,
  Star,
  Maximize2,
  Users,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  X,
  CalendarDays,
  Gem
} from 'lucide-react';
import { Room, RoomCategory, Currency, CURRENCY_SYMBOLS, CURRENCY_RATES } from '../types';

// Dynamic mapper for custom Azerbaijani amenities to gorgeous Lucide icons
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Crown,
  Tv,
  Waves,
  Coffee,
  Wine,
  Wifi,
  Utensils,
  Flame,
  Car,
  Music,
  Gift,
  Wind,
  Shield,
  Heart,
  Sparkles
};

function AmenityIcon({ iconName, className }: { iconName: string; className?: string }) {
  const IconComponent = iconMap[iconName] || Gem;
  return <IconComponent className={className} />;
}

interface RoomsListProps {
  rooms: Room[];
  currency: Currency;
  onSelectRoomForBooking: (roomId: string) => void;
  language: 'AZ' | 'EN';
  presetCategory: RoomCategory;
  presetGuests: number;
}

export default function RoomsList({
  rooms,
  currency,
  onSelectRoomForBooking,
  language,
  presetCategory,
  presetGuests,
}: RoomsListProps) {
  const [selectedCategory, setSelectedCategory] = useState<RoomCategory>('all');
  const [activeRoomDetail, setActiveRoomDetail] = useState<Room | null>(null);
  
  // Track image slide index per room card to allow on-card sliding
  const [cardImageIndex, setCardImageIndex] = useState<Record<string, number>>({});
  
  // Track image slide index in modal
  const [modalImageIdx, setModalImageIdx] = useState(0);

  // Sync category filter from Hero quick search if changed
  useEffect(() => {
    if (presetCategory) {
      setSelectedCategory(presetCategory);
    }
  }, [presetCategory]);

  const convertPrice = (priceInAzn: number) => {
    const rate = CURRENCY_RATES[currency];
    const symbol = CURRENCY_SYMBOLS[currency];
    const converted = Math.round(priceInAzn * rate);
    return `${symbol} ${converted.toLocaleString()}`;
  };

  const handleNextCardImage = (roomId: string, maxIdx: number, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering details modal
    setCardImageIndex((prev) => {
      const current = prev[roomId] || 0;
      return { ...prev, [roomId]: (current + 1) % maxIdx };
    });
  };

  const handlePrevCardImage = (roomId: string, maxIdx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setCardImageIndex((prev) => {
      const current = prev[roomId] || 0;
      return { ...prev, [roomId]: (current - 1 + maxIdx) % maxIdx };
    });
  };

  // Filter otaqlar:
  const filteredRooms = rooms.filter((room) => {
    const matchesCategory = selectedCategory === 'all' || room.category === selectedCategory;
    const matchesGuests = presetGuests ? room.maxOccupancy >= presetGuests : true;
    return matchesCategory && matchesGuests;
  });

  const categories: { id: RoomCategory; labelAz: string; labelEn: string }[] = [
    { id: 'all', labelAz: 'Bütün Otaqlar', labelEn: 'All Chambers' },
    { id: 'deluxe', labelAz: 'Deluxe', labelEn: 'Deluxe Rooms' },
    { id: 'suite', labelAz: 'Suite', labelEn: 'Suites' },
    { id: 'villa', labelAz: 'Villa', labelEn: 'Villas' },
    { id: 'penthouse', labelAz: 'Penthouse', labelEn: 'Penthouses' },
  ];

  return (
    <section id="rooms" className="py-24 bg-[#0a0a0a] text-zinc-100 scroll-mt-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 uppercase text-xs font-bold tracking-[0.25em] block mb-3">
            {language === 'AZ' ? 'LÜKS SAKİNLİK' : 'LUXURY RETREAT'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            {language === 'AZ' ? 'Xüsusi Otaq Və Süitlərimiz' : 'Our Accommodations'}
          </h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto rounded mb-6" />
          <p className="font-sans text-zinc-400 font-light text-base leading-relaxed">
            {language === 'AZ'
              ? 'Hər biri dəniz və ya dağ panoramalı, incəliklə döşənmiş, modern texnoloji təchizatlı və hüzur dolu lüks yaşayış sahələri.'
              : 'Impeccably appointed spaces combining contemporary design, highly sophisticated technological integrations, and direct panorama views.'}
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 pointer-events-auto ${
                  isActive
                    ? 'bg-amber-600 text-neutral-950 font-bold shadow-lg shadow-amber-600/10 transform -translate-y-0.5'
                    : 'bg-zinc-900 text-zinc-400 hover:bg-[#1f1f1f] border border-white/5'
                }`}
              >
                {language === 'AZ' ? cat.labelAz : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Filter Alert if Guest Query Preset is active */}
        {presetGuests > 0 && (
          <div className="mb-8 flex items-center justify-between bg-amber-600/10 border border-amber-600/25 px-4 py-3 rounded-lg max-w-xl mx-auto text-xs font-medium text-amber-200">
            <span>
              {language === 'AZ'
                ? `Süzgəc: Ən azı ${presetGuests} qonaq tutumu olan otaqlar göstərilir.`
                : `Filter active: Showing rooms accommodating at least ${presetGuests} guests.`}
            </span>
            <button
              onClick={() => {
                // Clear preset filter by scrolling or changing category
                setSelectedCategory('all');
              }}
              className="text-amber-500 hover:underline hover:text-amber-400 cursor-pointer"
            >
              {language === 'AZ' ? 'Həmsini Göstər' : 'Reset Filter'}
            </button>
          </div>
        )}

        {/* Rooms Card Grid */}
        <div id="rooms-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => {
              const currentImgIdx = cardImageIndex[room.id] || 0;
              const maxImages = room.images.length;

              return (
                <motion.div
                  key={room.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#121212]/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-2xl border border-white/5 hover:border-amber-600/30 hover:shadow-amber-500/5 transition-all duration-300 flex flex-col group h-full"
                >
                  
                  {/* Photo area with slide buttons */}
                  <div className="relative h-64 overflow-hidden bg-zinc-950">
                    <img
                      src={room.images[currentImgIdx]}
                      alt={room.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />

                    {/* Left/Right image switcher arrows on Card */}
                    <button
                      onClick={(e) => handlePrevCardImage(room.id, maxImages, e)}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-amber-600/90 hover:text-black text-white h-8 w-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 pointer-events-auto cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => handleNextCardImage(room.id, maxImages, e)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-amber-600/90 hover:text-black text-white h-8 w-8 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 pointer-events-auto cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>

                    {/* Micro-carousel tiny dots */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                      {room.images.map((_, dotIdx) => (
                        <div
                          key={dotIdx}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            currentImgIdx === dotIdx ? 'w-3.5 bg-amber-400' : 'w-1.5 bg-white/50'
                          }`}
                        />
                      ))}
                    </div>

                    {/* View Type Badge */}
                    <span className="absolute top-4 left-4 bg-zinc-950/80 backdrop-blur-md text-amber-500 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md border border-white/5">
                      {room.viewType.split(' ')[0]}
                    </span>

                    {/* Category Name Tag */}
                    <span className="absolute top-4 right-4 bg-zinc-900/95 backdrop-blur-md text-zinc-200 text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-md border border-white/5">
                      {room.category}
                    </span>
                  </div>

                  {/* Card Main Information */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-500 transition-colors">
                        {room.name}
                      </h3>
                      <div className="flex items-center space-x-0.5 text-amber-500">
                        <Star className="h-4 w-4 fill-amber-500 text-amber-500 animate-pulse" />
                        <span className="text-xs font-bold text-zinc-300 font-mono">{room.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    {/* Size and Bed Configurations info strip */}
                    <div className="flex items-center space-x-4 text-xs text-zinc-400 mb-4 pb-4 border-b border-white/5">
                      <div className="flex items-center">
                        <Maximize2 className="h-3.5 w-3.5 mr-1.5 text-amber-500" />
                        <span>{room.size} m²</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-3.5 w-3.5 mr-1.5 text-amber-500" />
                        <span>{room.maxOccupancy} {language === 'AZ' ? 'Nəfər' : 'Guests'}</span>
                      </div>
                      <div className="flex items-center">
                        <BedDouble className="h-3.5 w-3.5 mr-1.5 text-amber-500" />
                        <span>{room.bedType.split(' ')[0]}</span>
                      </div>
                    </div>

                    <p className="font-sans text-zinc-400 text-sm font-light leading-relaxed mb-6 line-clamp-2">
                      {room.description}
                    </p>

                    {/* Pricing details and multi action CTA bar */}
                    <div className="mt-auto pt-4 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                          {language === 'AZ' ? 'GÜNLÜK QİYMƏT' : 'PRICE PER NIGHT'}
                        </span>
                        <div className="flex items-baseline space-x-1">
                          <span className="font-serif text-2xl font-bold text-white">
                            {convertPrice(room.pricePerNight)}
                          </span>
                          <span className="text-xs text-zinc-500 font-light">
                            /{language === 'AZ' ? 'gecə' : 'night'}
                          </span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        {/* More Info button */}
                        <button
                          id={`btn-details-${room.id}`}
                          onClick={() => {
                            setActiveRoomDetail(room);
                            setModalImageIdx(0);
                          }}
                          className="bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs px-4 py-2.5 rounded-lg transition-all font-semibold cursor-pointer border border-white/5"
                        >
                          {language === 'AZ' ? 'Ətraflı' : 'Details'}
                        </button>
                        
                        {/* Instant book to sync wizard */}
                        <button
                          id={`btn-instant-book-${room.id}`}
                          onClick={() => onSelectRoomForBooking(room.id)}
                          className="bg-amber-600 hover:bg-amber-500 hover:text-neutral-950 text-neutral-950 text-xs px-4 py-2.5 rounded-lg transition-all font-bold cursor-pointer"
                        >
                          {language === 'AZ' ? 'Rezerv et' : 'Book'}
                        </button>
                      </div>
                    </div>

                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>

      {/* DETAILED OVERLAY DRAWER MODAL */}
      <AnimatePresence>
        {activeRoomDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveRoomDetail(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Body card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
            >
              
              {/* Close Button badge */}
              <button
                id="btn-modal-close"
                onClick={() => setActiveRoomDetail(null)}
                className="absolute top-4 right-4 z-20 h-10 w-10 flex items-center justify-center rounded-full bg-zinc-90 w border border-white/10 hover:bg-amber-600 hover:text-black hover:border-amber-600 text-white transition-all cursor-pointer shadow-lg outline-none"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Left Side: Photo slide deck */}
              <div className="md:w-1/2 relative bg-zinc-900 min-h-[250px] md:min-h-full">
                <img
                  src={activeRoomDetail.images[modalImageIdx]}
                  alt={activeRoomDetail.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Left/Right toggles */}
                <button
                  onClick={() => setModalImageIdx((prev) => (prev - 1 + activeRoomDetail.images.length) % activeRoomDetail.images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-amber-500 text-white hover:text-neutral-950 h-8 w-8 rounded-full flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setModalImageIdx((prev) => (prev + 1) % activeRoomDetail.images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-amber-500 text-white hover:text-neutral-950 h-8 w-8 rounded-full flex items-center justify-center transition-all cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>

                {/* Gallery thumbnail preview strips */}
                <div className="absolute bottom-4 left-4 right-4 flex space-x-2 bg-black/35 backdrop-blur-md p-2 rounded-xl">
                  {activeRoomDetail.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setModalImageIdx(index)}
                      className={`relative flex-1 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                        modalImageIdx === index ? 'border-amber-400 scale-[1.03]' : 'border-transparent opacity-60'
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="images-sub w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right Side: Features and full checkout details */}
              <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
                <div>
                  
                  {/* Title */}
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="bg-amber-600/10 text-amber-500 text-[10px] font-bold tracking-wider px-2 py-1 rounded border border-amber-600/25">
                      {activeRoomDetail.category.toUpperCase()}
                    </span>
                    <div className="flex items-center space-x-0.5 text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      <span className="text-xs font-bold text-zinc-300">{activeRoomDetail.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
                    {activeRoomDetail.name}
                  </h3>
                  <p className="text-xs text-amber-500 font-semibold mb-4 flex items-center">
                    <CalendarDays className="h-4 w-4 mr-1.5" />
                    {activeRoomDetail.viewType}
                  </p>

                  <p className="font-sans text-zinc-400 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                    {activeRoomDetail.description}
                  </p>

                  {/* High level properties pill strip */}
                  <div className="grid grid-cols-3 gap-2 bg-zinc-900/60 border border-white/5 p-4 rounded-2xl mb-6">
                    <div className="text-center border-r border-white/10">
                      <span className="block text-[8px] font-bold text-zinc-500 uppercase tracking-widest">{language === 'AZ' ? 'Genişlik' : 'Size'}</span>
                      <span className="text-xs font-semibold text-zinc-200">{activeRoomDetail.size} m²</span>
                    </div>
                    <div className="text-center border-r border-white/10">
                      <span className="block text-[8px] font-bold text-zinc-500 uppercase tracking-widest">{language === 'AZ' ? 'Tutum' : 'Occupancy'}</span>
                      <span className="text-xs font-semibold text-zinc-200">{activeRoomDetail.maxOccupancy} {language === 'AZ' ? 'Nəfər' : 'Adults'}</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-[8px] font-bold text-zinc-500 uppercase tracking-widest">{language === 'AZ' ? 'Yataq' : 'Bedding'}</span>
                      <span className="text-xs font-semibold text-zinc-200 truncate px-1 block">{activeRoomDetail.bedType.split(' ')[0]}</span>
                    </div>
                  </div>

                  {/* Amenities section */}
                  <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#B58B43] mb-3">
                    {language === 'AZ' ? 'OTAQ RAHATLIKLARI' : 'ROOM AMENITIES'}
                  </h4>
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {activeRoomDetail.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5 text-xs text-zinc-300">
                        <div className="h-6 w-6 rounded-full bg-amber-600/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                          <AmenityIcon iconName={amenity.icon} className="h-3.5 w-3.5" />
                        </div>
                        <span>{amenity.label}</span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Pricing & Reservation Action */}
                <div className="border-t border-white/10 pt-5 mt-auto flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-bold text-zinc-500 uppercase tracking-widest">
                      {language === 'AZ' ? 'GÜNLÜK QİYMƏT' : 'PRICE PER NIGHT'}
                    </span>
                    <span className="font-serif text-3xl font-extrabold text-white">
                      {convertPrice(activeRoomDetail.pricePerNight)}
                    </span>
                  </div>

                  <button
                    id="btn-modal-reserve-now"
                    onClick={() => {
                      onSelectRoomForBooking(activeRoomDetail.id);
                      setActiveRoomDetail(null);
                    }}
                    className="bg-amber-600 hover:bg-amber-500 text-neutral-950 font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wide shadow-lg transform transition-transform hover:scale-[1.02]"
                  >
                    {language === 'AZ' ? 'Bu Otağı Rezerv Et' : 'Reserve This Room'}
                  </button>
                </div>

              </div>
              
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
