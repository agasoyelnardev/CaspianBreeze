/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Users, Home, Search, Star, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { RoomCategory } from '../types';

interface HeroProps {
  onCheckAvailability: (filters: {
    checkIn: string;
    checkOut: string;
    guests: number;
    category: RoomCategory;
  }) => void;
  language: 'AZ' | 'EN';
}

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1920',
    titleAz: 'Gözəllik Və Lüksün Vəhdəti',
    descAz: 'Xəzərin qızılı sahillərində yerləşən, sizə xüsusi hazırlanmış sarsılmaz rahatlıq və lüks xidmət kompleksi.',
    titleEn: 'Where Luxury Meets Nature',
    descEn: 'An ultra-luxury sanctuary situated along the golden shores of the Caspian Sea, giving bespoke comforting experiences.',
  },
  {
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=1920',
    titleAz: 'Zəriflik Və Hüzurlu Anlar',
    descAz: 'Xüsusi xidmətçi (butler), şəxsi infinity hovuzları və unudulmaz təbiət mənzərələri ilə əhatə olunmuş kral suitləri.',
    titleEn: 'Elegant Havens Crafted For You',
    descEn: 'Royal suites with dedicated personalized butler service, private infinity pools, and pristine scenery.',
  },
  {
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1920',
    titleAz: 'Gourmet Dadlar Və Rahatlıq',
    descAz: 'Dünya şöhrətli şeflərdən premium ləzzətlər və dəniz kənarında unudulmaz xüsusi yeməklər.',
    titleEn: 'Exquisite Culinary Excellence',
    descEn: 'Indulge in high-end world gastronomy curated by award-winning global chefs on pristine private shores.',
  }
];

export default function Hero({ onCheckAvailability, language }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Quick Search Form fields
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [category, setCategory] = useState<RoomCategory>('all');

  // Initialize with tomorrow & 3 days after as defaults
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    const threeDaysAfter = new Date(today);
    threeDaysAfter.setDate(today.getDate() + 4);

    const pad = (n: number) => n.toString().padStart(2, '0');
    
    setCheckIn(`${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`);
    setCheckOut(`${threeDaysAfter.getFullYear()}-${pad(threeDaysAfter.getMonth() + 1)}-${pad(threeDaysAfter.getDate())}`);
  }, []);

  // Set up auto-scroll for hero showcase slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailability({
      checkIn,
      checkOut,
      guests,
      category,
    });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden pt-16">
      
      {/* Background Slideshow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-amber-600/5 rounded-full blur-[120px] pointer-events-none z-10" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-900/10 rounded-full blur-[100px] pointer-events-none z-10" />
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0"
          >
            <div className="absolute inset-y-0 inset-x-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-black/75 z-10" />
            <img
              src={HERO_SLIDES[currentSlide].image}
              alt="Caspian Breeze Resort"
              className="w-full h-full object-cover filter brightness-[0.6]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Slide Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all cursor-pointer hidden md:flex"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 h-11 w-11 rounded-full border border-white/20 bg-black/30 backdrop-blur-sm text-white flex items-center justify-center hover:bg-amber-500 hover:text-black transition-all cursor-pointer hidden md:flex"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Index Indicators */}
      <div className="absolute bottom-40 left-12 z-20 flex space-x-2 hidden sm:flex">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              currentSlide === idx ? 'w-8 bg-amber-500' : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Hero Central Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 text-center md:text-left">
        <div className="max-w-3xl">
          {/* Subtle Location Tag */}
          <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider mb-6">
            <MapPin className="h-3.5 w-3.5" />
            <span>Nardaran sahili, Bakı • Azərbaycan</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-tight mb-4">
                {language === 'AZ' ? HERO_SLIDES[currentSlide].titleAz : HERO_SLIDES[currentSlide].titleEn}
              </h1>
              <p className="font-sans text-neutral-300 text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-2xl font-light">
                {language === 'AZ' ? HERO_SLIDES[currentSlide].descAz : HERO_SLIDES[currentSlide].descEn}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Quick Stats */}
          <div className="flex items-center space-x-6 mb-12 flex-wrap justify-center md:justify-start gap-y-3">
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-4 w-4 fill-amber-500 text-amber-500" />
              ))}
              <span className="text-white text-xs font-semibold ml-2 font-mono">5.0 Star Resort</span>
            </div>
            <div className="h-4 w-px bg-neutral-700 hidden sm:block" />
            <div className="text-neutral-300 text-xs font-medium uppercase tracking-wide">
              {language === 'AZ' ? 'Şəxsi Çimərlik' : 'Private Sandy Beach'}
            </div>
            <div className="h-4 w-px bg-neutral-700 hidden sm:block" />
            <div className="text-neutral-300 text-xs font-medium uppercase tracking-wide">
              {language === 'AZ' ? '24/7 Butler xidməti' : '24/7 Butler Service'}
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Interactive Booking Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="bg-zinc-900/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
              
              {/* Check-in Date */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-amber-500 flex items-center">
                  <Calendar className="h-3 w-3 mr-1.5 animate-pulse" />
                  {language === 'AZ' ? 'Giriş Tarixi' : 'Check-In'}
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full bg-zinc-800 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-white text-sm rounded-lg p-3 outline-none transition-colors"
                  required
                />
              </div>

              {/* Check-out Date */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-bold tracking-widest text-amber-500 flex items-center">
                  <Calendar className="h-3 w-3 mr-1.5 animate-pulse" />
                  {language === 'AZ' ? 'Çıxış Tarixi' : 'Check-Out'}
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  className="w-full bg-zinc-800 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-white text-sm rounded-lg p-3 outline-none transition-colors"
                  required
                />
              </div>

              {/* Guest count & Room choice */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-amber-500 flex items-center">
                    <Users className="h-3 w-3 mr-1" />
                    {language === 'AZ' ? 'Qonaq' : 'Guests'}
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-zinc-800 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-white text-xs rounded-lg p-3 outline-none transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                      <option key={g} value={g} className="bg-zinc-900">
                        {g} {language === 'AZ' ? 'Qonaq' : 'Guest(s)'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-bold tracking-widest text-amber-500 flex items-center">
                    <Home className="h-3 w-3 mr-1" />
                    {language === 'AZ' ? 'Otaq Tipi' : 'Category'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as RoomCategory)}
                    className="w-full bg-zinc-800 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 text-white text-xs rounded-lg p-3 outline-none transition-colors"
                  >
                    <option value="all" className="bg-zinc-900">{language === 'AZ' ? 'Hamısı' : 'All Rooms'}</option>
                    <option value="deluxe" className="bg-zinc-900">Deluxe</option>
                    <option value="suite" className="bg-zinc-900">Suite</option>
                    <option value="villa" className="bg-zinc-900">Villa</option>
                    <option value="penthouse" className="bg-zinc-900">Penthouse</option>
                  </select>
                </div>
              </div>

              {/* Submit / Action Button */}
              <button
                type="submit"
                id="search-booking-submit"
                className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-bold p-3.5 rounded-lg text-xs md:text-sm uppercase tracking-wider flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-md transform hover:scale-[1.02]"
              >
                <Search className="h-4 w-4" />
                <span>{language === 'AZ' ? 'Mövcudluğu Yoxla' : 'Check Availability'}</span>
              </button>

            </form>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
