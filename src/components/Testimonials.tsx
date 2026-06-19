/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, MessageSquareCode, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
  onAddTestimonial: (newTestimonial: Omit<Testimonial, 'id' | 'date'>) => void;
  language: 'AZ' | 'EN';
}

export default function Testimonials({ testimonials, onAddTestimonial, language }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Submit Feedback forms States
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [roomCategory, setRoomCategory] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    setSubmitting(true);
    
    // Simulate slight backend lag for luxurious animations
    setTimeout(() => {
      onAddTestimonial({
        name,
        rating,
        comment,
        roomCategory: roomCategory || (language === 'AZ' ? 'Lüks Deluxe Otaq' : 'Deluxe Suit Class'),
        avatarSeed: name,
      });
      setName('');
      setComment('');
      setRoomCategory('');
      setSuccess(true);
      setSubmitting(false);

      // Dismiss success screen after 3 seconds
      setTimeout(() => setSuccess(false), 4000);
    }, 800);
  };

  const getInitials = (fullName: string) => {
    return fullName
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'Q';
  };

  // Safe color array mapped to guest initials background
  const bgColors = [
    'bg-amber-700/20 text-amber-500', 
    'bg-emerald-700/20 text-emerald-500', 
    'bg-indigo-700/20 text-indigo-500', 
    'bg-rose-700/20 text-rose-500'
  ];

  const getAvatarColor = (seed: string) => {
    let sum = 0;
    for (let i = 0; i < seed.length; i++) sum += seed.charCodeAt(i);
    return bgColors[sum % bgColors.length];
  };

  // Math metrics sums
  const averageRating = (
    testimonials.reduce((acc, t) => acc + t.rating, 0) / testimonials.length
  ).toFixed(1);

  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0a] text-white scroll-mt-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-amber-500 uppercase text-xs font-bold tracking-[0.25em] block mb-3 animate-pulse">
            {language === 'AZ' ? 'MÜŞTƏRİ GÖZLƏNTİLƏRİ' : 'VERIFIED REVIEWS'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            {language === 'AZ' ? 'Qonaqlarımızın Rəyləri' : 'What Our Guests Say'}
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-6" />
          <p className="font-sans text-zinc-400 font-light text-sm leading-relaxed">
            {language === 'AZ'
              ? 'Xəbər agentləri, biznes elitaları və sənət insanlarının Caspian Breeze otelində yaşadıqları real reytinqlər.'
              : 'Unbiased reviews written by business executives, global citizens, and newlywed couples.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* LEFT COLUMN: ACTIVE DYNAMIC TESTIMONIAL SLIDER CAROUSEL */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Average scoring widget info card */}
            <div className="bg-zinc-950/40 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-white/10 flex items-center justify-between text-white">
              <div>
                <span className="block text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                  {language === 'AZ' ? 'MÜŞTƏRİ MƏMNUNİYYƏTİ' : 'AVERAGE RATING'}
                </span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="font-sans text-3xl font-extrabold text-zinc-100">{averageRating}</span>
                  <span className="text-xs text-zinc-500">/ 5.0</span>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const isFilled = star <= Math.round(Number(averageRating));
                  return (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        isFilled ? 'text-amber-500 fill-amber-500' : 'text-zinc-700'
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-xs font-semibold text-zinc-400">
                {testimonials.length} {language === 'AZ' ? 'rəy əsasında' : 'verified reviews'}
              </span>
            </div>

            {/* Slider window box */}
            <div className="bg-zinc-955/20 backdrop-blur-sm rounded-3xl p-8 shadow-md border border-white/5 relative min-h-[280px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-4">
                    {/* Colored initials avatar */}
                    <div className={`h-14 w-14 rounded-full flex items-center justify-center font-bold tracking-wider text-sm ${getAvatarColor(testimonials[currentIndex].avatarSeed)}`}>
                      {getInitials(testimonials[currentIndex].name)}
                    </div>

                    <div>
                      <h4 className="font-serif text-lg font-bold text-zinc-100">{testimonials[currentIndex].name}</h4>
                      {testimonials[currentIndex].roomCategory && (
                        <span className="text-[10px] bg-amber-500/10 text-amber-400 border border-amber-550/20 font-bold tracking-wider px-2 py-0.5 rounded uppercase font-mono">
                          {testimonials[currentIndex].roomCategory}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4.5 w-4.5 ${
                          star <= testimonials[currentIndex].rating ? 'text-amber-500 fill-amber-500' : 'text-zinc-800'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="font-sans text-zinc-300 text-sm leading-relaxed italic font-light">
                    "{testimonials[currentIndex].comment}"
                  </p>

                  {/* Review Date tag */}
                  <span className="block text-[10px] text-zinc-500 font-mono font-semibold uppercase tracking-wider">
                    {testimonials[currentIndex].date}
                  </span>
                </motion.div>
              </AnimatePresence>

              {/* Slider Directional Arrows Controls */}
              <div className="flex items-center space-x-3 mt-6 justify-end">
                <button
                  onClick={prevReview}
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-white transition-all cursor-pointer shadow-sm pointer-events-auto"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <span className="text-xs text-zinc-500 font-mono font-bold">
                  {currentIndex + 1} / {testimonials.length}
                </span>
                <button
                  onClick={nextReview}
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-zinc-900 border border-white/5 hover:bg-zinc-800 text-white transition-all cursor-pointer shadow-sm pointer-events-auto"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>

            </div>

          </div>

          {/* RIGHT COLUMN: REVIEWS SUBMISSION FORMS ENGINE */}
          <div className="lg:col-span-5 bg-zinc-950/40 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-lg border border-white/10">
            
            <h3 className="font-serif text-xl font-bold text-zinc-100 mb-2">
              {language === 'AZ' ? 'Bizə rəyinizi yazın' : 'Write a Review'}
            </h3>
            <p className="text-xs text-zinc-400 font-light mb-6">
              {language === 'AZ' 
                ? 'Sizin tövsiyələriniz və qiymətli rəyləriniz bizim üçün vacibdir.'
                : 'Your valuable experiences help us evolve our hospitality services.'}
            </p>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="form-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-10 space-y-4"
                >
                  <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto animate-bounce" />
                  <h4 className="font-serif text-lg font-bold text-zinc-100">
                    {language === 'AZ' ? 'Rəyiniz Təsdiqləndi!' : 'Thank you!'}
                  </h4>
                  <p className="text-zinc-400 text-xs font-light max-w-xs mx-auto leading-relaxed">
                    {language === 'AZ'
                      ? 'Təşəkkür edirik! Rəyiniz siyahıya daxil edildi və reytinq cədvəli dərhal yeniləndi.'
                      : 'We appreciation your comment! It has been compiled in memory, recalculating averages instantly.'}
                  </p>
                </motion.div>
              ) : (
                <form key="review-form" onSubmit={handleFormSubmit} className="space-y-4">
                  
                  {/* Name field */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                      {language === 'AZ' ? 'Adınız Soyadınız *' : 'Your Full Name *'}
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Məsələn: Rəşad Əliyev"
                      className="w-full bg-[#121212]/85 border border-white/5 text-xs sm:text-sm rounded-lg p-3 outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 text-white transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Room category experienced field */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                      {language === 'AZ' ? 'Qaldığınız otaq növü (Könüllü)' : 'Suite Class Experienced (Optional)'}
                    </label>
                    <select
                      value={roomCategory}
                      onChange={(e) => setRoomCategory(e.target.value)}
                      className="w-full bg-[#121212]/85 border border-white/5 text-xs rounded-lg p-3 outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 text-white transition-all duration-300"
                    >
                      <option value="" className="bg-zinc-950">{language === 'AZ' ? '-- Otaq seçin --' : '-- Choose suite class --'}</option>
                      <option value="Xəzər Sultan Penthouse" className="bg-zinc-950">Xəzər Sultan Penthouse</option>
                      <option value="Caspian Sunset Panorama Suite" className="bg-zinc-950">Caspian Sunset Panorama Suite</option>
                      <option value="Vip Şahdağ Meşə Villası" className="bg-zinc-950">Vip Şahdağ Meşə Villası</option>
                      <option value="Kral Sahil Villası" className="bg-zinc-950">Kral Sahil Villası</option>
                      <option value="Gözəl Dəniz Deluxe Otaq" className="bg-zinc-950">Gözəl Dəniz Deluxe Otaq</option>
                    </select>
                  </div>

                  {/* Stars Selection panel */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider block">
                      {language === 'AZ' ? 'Otel Reytinqiniz *' : 'Star Rating *'}
                    </label>
                    <div className="flex items-center space-x-1 animate-pulse">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          className="text-amber-500 hover:scale-110 transition-transform cursor-pointer focus:outline-none"
                        >
                          <Star
                            className={`h-6 w-6 ${
                              star <= rating ? 'fill-amber-500 text-amber-500' : 'text-zinc-800'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Feedback text input */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                      {language === 'AZ' ? 'Rəyiniz / Şərhləriniz *' : 'Feedback / Message *'}
                    </label>
                    <textarea
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      rows={3}
                      placeholder={language === 'AZ' ? 'Oteldəki təcrübələriniz haqqında yazın...' : 'Share details of your experiences...'}
                      className="w-full bg-[#121212]/85 border border-white/5 text-xs sm:text-sm rounded-lg p-3 outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 text-white resize-none transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    id="submit-guest-review"
                    disabled={submitting}
                    className="w-full bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-neutral-950 font-extrabold p-3 rounded-lg text-xs uppercase tracking-wider shadow transition-all duration-300 hover:scale-[1.011] flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>{submitting ? (language === 'AZ' ? 'Göndərilir...' : 'Submitting...') : (language === 'AZ' ? 'Rəyi Göndər' : 'Post Review')}</span>
                  </button>

                </form>
              )}
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
