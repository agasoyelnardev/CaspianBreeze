/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  Users,
  Briefcase,
  Sparkles,
  Car,
  Utensils,
  Heart,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  FileText,
  Clock,
  MapPin,
  Mail,
  Phone,
  User,
  ShieldAlert,
  Info
} from 'lucide-react';
import { Room, ExtraService, Currency, CURRENCY_SYMBOLS, CURRENCY_RATES } from '../types';

interface BookingFormProps {
  rooms: Room[];
  extraServices: ExtraService[];
  selectedRoomId: string | null;
  setSelectedRoomId: (id: string | null) => void;
  currency: Currency;
  language: 'AZ' | 'EN';
  onBookingSuccess: () => void;
}

export default function BookingForm({
  rooms,
  extraServices,
  selectedRoomId,
  setSelectedRoomId,
  currency,
  language,
  onBookingSuccess,
}: BookingFormProps) {
  
  // Wizard steps: 1 = Room & Dates, 2 = Extras, 3 = Personal Info, 4 = Confirmation & Receipt
  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState('');

  // 1. Dates & Occupancy States
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(1);

  // 2. Extras State
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  // 3. Customer Info States
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Successful confirmation state
  const [confirmedBookingId, setConfirmedBookingId] = useState<string | null>(null);

  // Sync Check-in / Check-out default tomorrow & 3 days later
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    const threeDaysAfter = new Date(today);
    threeDaysAfter.setDate(today.getDate() + 4);

    const pad = (n: number) => n.toString().padStart(2, '0');
    
    if (!checkIn) {
      setCheckIn(`${tomorrow.getFullYear()}-${pad(tomorrow.getMonth() + 1)}-${pad(tomorrow.getDate())}`);
    }
    if (!checkOut) {
      setCheckOut(`${threeDaysAfter.getFullYear()}-${pad(threeDaysAfter.getMonth() + 1)}-${pad(threeDaysAfter.getDate())}`);
    }
  }, []);

  // Calculate nights dynamically whenever dates mutate
  useEffect(() => {
    if (checkIn && checkOut) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const diffTime = d2.getTime() - d1.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays > 0) {
        setNights(diffDays);
        setErrorMsg('');
      } else {
        setNights(0);
        setErrorMsg(language === 'AZ' ? 'Çıxış tarixi giriş tarixindən sonra olmalıdır!' : 'Check-out date must succeed Check-In date.');
      }
    }
  }, [checkIn, checkOut, language]);

  const activeRoom = rooms.find((r) => r.id === (selectedRoomId || ''));

  // Conversion Helpers
  const convertValue = (valInAzn: number) => {
    return valInAzn * CURRENCY_RATES[currency];
  };

  const formatPrice = (valInAzn: number) => {
    const sym = CURRENCY_SYMBOLS[currency];
    const converted = Math.round(convertValue(valInAzn));
    return `${sym} ${converted.toLocaleString()}`;
  };

  // Math totals for step summaries
  const calculateCosts = () => {
    if (!activeRoom) return { roomCost: 0, extrasCost: 0, tax: 0, total: 0 };
    
    const roomCost = activeRoom.pricePerNight * nights;
    
    let extrasCost = 0;
    selectedExtras.forEach((extraId) => {
      const s = extraServices.find((ext) => ext.id === extraId);
      if (!s) return;
      if (s.type === 'daily') {
        extrasCost += s.price * nights;
      } else if (s.type === 'per_person') {
        extrasCost += s.price * guests;
      } else {
        extrasCost += s.price;
      }
    });

    const subtotal = roomCost + extrasCost;
    const tax = subtotal * 0.18; // 18% VAT (ƏDV) in Azerbaijan
    const total = subtotal + tax;

    return {
      roomCost,
      extrasCost,
      tax,
      total,
    };
  };

  const { roomCost, extrasCost, tax, total } = calculateCosts();

  // Wizard navigation guards
  const handleNextStep = () => {
    if (step === 1) {
      if (!selectedRoomId) {
        setErrorMsg(language === 'AZ' ? 'Lütfən süzgəcdən otaq seçin!' : 'Please pick a room to proceed.');
        return;
      }
      if (nights <= 0) {
        setErrorMsg(language === 'AZ' ? 'Lütfən düzgün tarixlər təyin edin!' : 'Please fix the check-in calendar.');
        return;
      }
      if (activeRoom && guests > activeRoom.maxOccupancy) {
        setErrorMsg(
          language === 'AZ'
            ? `Seçilmiş otaq maks. ${activeRoom.maxOccupancy} qonaq qəbul edə bilər!`
            : `Selected room accepts a maximum of ${activeRoom.maxOccupancy} guests.`
        );
        return;
      }
      setErrorMsg('');
    }

    if (step === 3) {
      if (!fullName.trim() || !email.trim() || !phone.trim()) {
        setErrorMsg(language === 'AZ' ? 'Mütləq sahələri ulduzla (*) qeyd olunmuş doldurun!' : 'Please complete all required fields.');
        return;
      }
      setErrorMsg('');
    }

    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setErrorMsg('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleToggleExtra = (extraId: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

  // Submit and show high-end ticket
  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mockId = `CSB-${Math.floor(100000 + Math.random() * 900000)}-2026`;
    setConfirmedBookingId(mockId);
    onBookingSuccess();
  };

  const handleRestart = () => {
    setStep(1);
    setSelectedRoomId(null);
    setSelectedExtras([]);
    setConfirmedBookingId(null);
    setSpecialRequests('');
  };

  // Helper matching individual SVG icons for extra services
  const getExtraIcon = (iconStr: string) => {
    switch (iconStr) {
      case 'Sparkles':
        return <Sparkles className="h-5 w-5 text-amber-500" />;
      case 'Car':
        return <Car className="h-5 w-5 text-amber-500" />;
      case 'Utensils':
        return <Utensils className="h-5 w-5 text-amber-500" />;
      case 'Heart':
        return <Heart className="h-5 w-5 text-amber-500" />;
      default:
        return <Sparkles className="h-5 w-5 text-amber-500" />;
    }
  };

  return (
    <section id="booking-wizard" className="py-24 bg-[#0a0a0a] text-white scroll-mt-12 relative overflow-hidden border-t border-white/10">
      
      {/* Decorative Warm Accent Light Flares */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-amber-500 uppercase text-xs font-bold tracking-[0.2em] block mb-2 animate-pulse">
            {language === 'AZ' ? 'SÜRƏTLİ VƏ TƏHLÜKƏSİZ' : 'CALCULATOR & BOOKING'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-white">
            {language === 'AZ' ? 'Rezervasiya və Qiymət Hesablayıcısı' : 'Reservation Wizard'}
          </h2>
          <p className="text-zinc-400 text-sm font-light">
            {language === 'AZ'
              ? 'Xidmətləri ləğv etmək, otaq dəyişmək və ya əlavələri seçmək dərhal qiymət cədvəlinə təsir edir.'
              : 'Add extras, alter stay lengths, and verify complete premium tariff charts instantly.'}
          </p>
        </div>

        {/* Dynamic Wizard Content container */}
        <div className="bg-zinc-950/40 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/5">
          
          {/* STEP INDICATORS TIMELINE */}
          {!confirmedBookingId && (
            <div className="bg-zinc-950/80 border-b border-white/10 p-6 flex items-center justify-between overflow-x-auto text-xs font-semibold gap-4">
              {[
                { s: 1, az: 'Otaq & Tarix', en: 'Room & Dates' },
                { s: 2, az: 'Xidmətlər', en: 'Curated Services' },
                { s: 3, az: 'Şəxsi Məlumatlar', en: 'Identity Info' },
                { s: 4, az: 'Çek Təsdiqi', en: 'Invoice Ticket' },
              ].map((item) => {
                const isActive = step === item.s;
                const isPassed = step > item.s;
                return (
                  <div key={item.s} className="flex items-center space-x-2 shrink-0">
                    <div
                      className={`h-7 w-7 rounded-full flex items-center justify-center font-bold font-mono transition-all duration-300 ${
                        isActive
                          ? 'bg-amber-600 text-neutral-950 scale-110 shadow'
                          : isPassed
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-zinc-900 text-zinc-500 border border-white/5'
                      }`}
                    >
                      {item.s}
                    </div>
                    <span
                      className={`tracking-wide ${
                        isActive ? 'text-amber-400' : isPassed ? 'text-emerald-400 font-light' : 'text-zinc-500 font-light'
                      }`}
                    >
                      {language === 'AZ' ? item.az : item.en}
                    </span>
                    {item.s < 4 && <div className="h-0.5 w-6 bg-white/5 hidden sm:block" />}
                  </div>
                );
              })}
            </div>
          )}

          {/* Validation Feedback Strip */}
          {errorMsg && !confirmedBookingId && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-rose-500/10 border-b border-rose-500/30 text-rose-300 p-4 shrink-0 text-sm flex items-center space-x-2"
            >
              <ShieldAlert className="h-5 w-5 flex-shrink-0" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* MAIN FORM FLOW BODY */}
          <div className="p-6 sm:p-8">
            <AnimatePresence mode="wait">
              
              {!confirmedBookingId ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  {/* Left Side: Wizard inputs columns */}
                  <div className="lg:col-span-8 space-y-6">
                    
                    {/* STEP 1: Room selection & Calendar configuration */}
                    {step === 1 && (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-5"
                      >
                        <h3 className="text-lg font-serif font-semibold text-amber-200 mb-4">
                          {language === 'AZ' ? 'Lütfən otağı və qalacağınız günləri seçin' : 'Set Your Luxurious Stay Dates'}
                        </h3>

                        {/* Room selection Dropdown */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider">
                            {language === 'AZ' ? 'Premium Otaq / Süit Seçimi' : 'Room & Suite Class'}
                          </label>
                          <select
                            value={selectedRoomId || ''}
                            onChange={(e) => {
                              setSelectedRoomId(e.target.value || null);
                              setErrorMsg('');
                            }}
                            className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-neutral-100 font-serif transition-all duration-300 pointer-events-auto"
                          >
                            <option value="" className="bg-zinc-950">
                              {language === 'AZ' ? '-- Otaq seçin --' : '-- Choose a Room Category --'}
                            </option>
                            {rooms.map((room) => (
                              <option key={room.id} value={room.id} className="bg-zinc-950">
                                {room.name} — ({formatPrice(room.pricePerNight)}/{language === 'AZ' ? 'gecə' : 'night'})
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Stay Dates entry fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center">
                              <Calendar className="h-4 w-4 mr-1.5 text-amber-500" />
                              {language === 'AZ' ? 'Otelə Giriş Tarixi' : 'Check-In Arrival'}
                            </label>
                            <input
                              type="date"
                              value={checkIn}
                              min={new Date().toISOString().split('T')[0]}
                              onChange={(e) => setCheckIn(e.target.value)}
                              className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white transition-all duration-300 pointer-events-auto"
                              required
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center">
                              <Calendar className="h-4 w-4 mr-1.5 text-amber-500" />
                              {language === 'AZ' ? 'Oteldən Çıxış Tarixi' : 'Check-Out Departure'}
                            </label>
                            <input
                              type="date"
                              value={checkOut}
                              min={checkIn || new Date().toISOString().split('T')[0]}
                              onChange={(e) => setCheckOut(e.target.value)}
                              className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white transition-all duration-300 pointer-events-auto"
                              required
                            />
                          </div>
                        </div>

                        {/* Guests limit constraint */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center">
                            <Users className="h-4 w-4 mr-1.5 text-amber-500" />
                            {language === 'AZ' ? 'Qonaq Sayı' : 'Total Guests Count'}
                          </label>
                          <select
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white transition-all duration-300 pointer-events-auto"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((g) => (
                              <option key={g} value={g} className="bg-zinc-950">
                                {g} {language === 'AZ' ? 'Qonaq' : 'Guest(s)'}
                              </option>
                            ))}
                          </select>
                        </div>

                        {activeRoom && (
                          <div className="bg-zinc-900/40 p-4 rounded-xl border border-white/5 text-xs flex items-start space-x-3 text-zinc-300">
                            <Info className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-semibold text-zinc-200 mb-1">
                                {language === 'AZ' ? `Seçilmiş Otaq Tutumu: Maks. ${activeRoom.maxOccupancy} nəfər` : `Max Occupancy: ${activeRoom.maxOccupancy} guests`}
                              </p>
                              <p className="font-light">
                                {language === 'AZ'
                                  ? `${activeRoom.size} m² lüks otaqda ${activeRoom.bedType} yataq növü və möhtəşəm ${activeRoom.viewType.toLowerCase()} təqdim olunur.`
                                  : `Includes ${activeRoom.bedType} bedding arrangements set inside a highly custom ${activeRoom.size} m² masterplan.`}
                              </p>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* STEP 2: Selected Extra Amenities Packages */}
                    {step === 2 && (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-4"
                      >
                        <h3 className="text-lg font-serif font-semibold text-amber-200 mb-2">
                          {language === 'AZ' ? 'Əlavə VIP Xidmətlər Seçin' : 'Select Curated Add-On Luxuries'}
                        </h3>
                        <p className="text-neutral-400 text-xs font-light mb-4">
                          {language === 'AZ'
                            ? 'Qonaqlığınızı daha da unudulmaz etmək üçün xidmətçilərimiz hər təfərrüatı hazırlasınlar.'
                            : 'Bespoke additions curated for premium travelers to absolute comfort.'}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {extraServices.map((service) => {
                            const isChecked = selectedExtras.includes(service.id);
                            return (
                              <div
                                key={service.id}
                                onClick={() => handleToggleExtra(service.id)}
                                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex flex-col justify-between pointer-events-auto ${
                                  isChecked
                                    ? 'bg-amber-600/10 border-amber-550 shadow-lg shadow-amber-650/5'
                                    : 'bg-zinc-900 hover:bg-[#1C1C1C]/80 border-white/5 hover:border-amber-600/20'
                                }`}
                              >
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-white/5">
                                      {getExtraIcon(service.icon)}
                                    </div>
                                    <input
                                      type="checkbox"
                                      checked={isChecked}
                                      onChange={() => {}} // Swallowed since card click toggles
                                      className="accent-amber-500 h-4.5 w-4.5 cursor-pointer pointer-events-none"
                                    />
                                  </div>
                                  <h4 className="font-semibold text-sm text-zinc-100 mb-1">{service.name}</h4>
                                  <p className="text-zinc-400 text-xs font-light line-clamp-3 mb-4 leading-relaxed">
                                    {service.description}
                                  </p>
                                </div>

                                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                                  <span className="text-[10px] text-amber-500 font-semibold tracking-wider uppercase">
                                    {service.type === 'daily'
                                      ? (language === 'AZ' ? 'Günlük' : 'Daily')
                                      : service.type === 'per_person'
                                      ? (language === 'AZ' ? 'Nəfər sayına' : 'Per Person')
                                      : (language === 'AZ' ? 'Bir dəfə' : 'Once-Off')}
                                  </span>
                                  <span className="text-xs font-sans font-extrabold text-zinc-100">
                                    {formatPrice(service.price)}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: Personal/Contact data form fields */}
                    {step === 3 && (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-4"
                      >
                        <h3 className="text-lg font-serif font-semibold text-amber-200 mb-4 font-normal">
                          {language === 'AZ' ? 'Şəxsi və Əlaqə məlumatlarınızı daxil edin' : 'Guest Context & Identification'}
                        </h3>

                        {/* Full name input */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center">
                            <User className="h-4 w-4 mr-1.5 text-amber-500" />
                            {language === 'AZ' ? 'Ad Soyadınız *' : 'Full Name *'}
                          </label>
                          <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Məsələn: Elnur Ağayev"
                            className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white transition-all duration-300 pointer-events-auto"
                            required
                          />
                        </div>

                        {/* Email / Contact details */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center">
                              <Mail className="h-4 w-4 mr-1.5 text-amber-500" />
                              {language === 'AZ' ? 'E-poçt Ünvanı *' : 'E-mail Address *'}
                            </label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="elnur@example.com"
                              className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white transition-all duration-300 pointer-events-auto"
                              required
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center">
                              <Phone className="h-4 w-4 mr-1.5 text-amber-500" />
                              {language === 'AZ' ? 'Telefon nömrəsi *' : 'Mobile Phone *'}
                            </label>
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="+994 50 123 45 67"
                              className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white transition-all duration-300 pointer-events-auto"
                              required
                            />
                          </div>
                        </div>

                        {/* Special requests comments */}
                        <div className="space-y-1.5">
                          <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider">
                            {language === 'AZ' ? 'Xüsusi İstəklər (Körpə çarpayısı, evlilik ildönümü bəzədilməsi və s.)' : 'Special Requests & Dietary details'}
                          </label>
                          <textarea
                            value={specialRequests}
                            onChange={(e) => setSpecialRequests(e.target.value)}
                            rows={3}
                            placeholder={language === 'AZ' ? 'Varsa xüsusi qeydləriniz və tələbləriniz...' : 'e.g. feather pillows, gluten-free dining...'}
                            className="w-full bg-[#121212]/80 border border-white/5 focus:border-amber-600 focus:ring-1 focus:ring-amber-600/40 focus:bg-zinc-900 p-3.5 rounded-xl outline-none text-sm text-white resize-none pointer-events-auto"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4: Review and confirmation invoice */}
                    {step === 4 && (
                      <motion.div
                        key="step-4"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-6"
                      >
                        <h3 className="text-lg font-serif font-semibold text-amber-200">
                          {language === 'AZ' ? 'Məlumatların Təsdiqi və Sifariş' : 'Review Premium Invoice Summary'}
                        </h3>

                        <div className="bg-zinc-900/60 border border-white/5 rounded-2xl p-5 space-y-4">
                          <h4 className="text-xs font-bold text-amber-500 tracking-wider uppercase mb-2">
                            {language === 'AZ' ? 'REZERVASİYA MƏLUMATLARI' : 'ACCOMMODATION INFO'}
                          </h4>

                          <div className="grid grid-cols-2 gap-4 text-xs font-light">
                            <div>
                              <span className="text-zinc-400 block mb-1">{language === 'AZ' ? 'Ad Soyad' : 'Lead Guest'}</span>
                              <span className="font-semibold text-zinc-100">{fullName}</span>
                            </div>
                            <div>
                              <span className="text-zinc-400 block mb-1">{language === 'AZ' ? 'Otaq növü' : 'Selected Suite'}</span>
                              <span className="font-semibold text-zinc-100">{activeRoom?.name}</span>
                            </div>
                            <div>
                              <span className="text-zinc-400 block mb-1">{language === 'AZ' ? 'Giriş / Çıxış' : 'Check-In / Out'}</span>
                              <span className="font-semibold text-zinc-100">
                                {checkIn} — {checkOut}
                              </span>
                            </div>
                            <div>
                              <span className="text-zinc-400 block mb-1">{language === 'AZ' ? 'Qonaqlar & Günlər' : 'Guests & Nights'}</span>
                              <span className="font-semibold text-zinc-100">
                                {guests} {language === 'AZ' ? 'qonaq' : 'guest'}, {nights} {language === 'AZ' ? 'gecə' : 'nights'}
                              </span>
                            </div>
                          </div>

                          {selectedExtras.length > 0 && (
                            <div className="pt-3 border-t border-white/5">
                              <span className="text-zinc-400 text-xs block mb-2 font-semibold">
                                {language === 'AZ' ? 'Əlavə qoşulmuş xidmətlər:' : 'Selected Extras Packages:'}
                              </span>
                              <div className="flex flex-wrap gap-2">
                                {selectedExtras.map((extraId) => {
                                  const s = extraServices.find((e) => e.id === extraId);
                                  return (
                                    <span
                                      key={extraId}
                                      className="text-[10px] bg-amber-500/10 border border-amber-500/30 text-amber-400 px-3 py-1.5 rounded-full font-light"
                                    >
                                      {s?.name}
                                    </span>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {specialRequests && (
                            <div className="pt-3 border-t border-white/5 text-xs">
                              <span className="text-zinc-400 block mb-1">{language === 'AZ' ? 'Xüsusi qeydlər:' : 'Special instructions:'}</span>
                              <p className="text-zinc-200 italic font-light">"{specialRequests}"</p>
                            </div>
                          )}
                        </div>

                        {/* Interactive confirmation button triggers receipt */}
                        <form onSubmit={handleFinalSubmit}>
                          <button
                            type="submit"
                            id="confirmed-booking-submit"
                            className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-extrabold p-5 rounded-2xl text-sm uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 transition-transform duration-300 hover:scale-[1.01] cursor-pointer"
                          >
                            <CheckCircle className="h-5 w-5" />
                            <span>{language === 'AZ' ? 'Rezervasiyanı Təsdiqlə və Çeki Al' : 'Submit & Secure Reservation'}</span>
                          </button>
                        </form>
                      </motion.div>
                    )}

                  </div>

                  {/* Right Side: STICKY LIVE COST CALCULATOR RECEIPTS BILL */}
                  <div className="lg:col-span-4" id="accounting-bill">
                    <div className="bg-zinc-900/60 border border-white/10 p-6 rounded-2xl sticky top-24 space-y-5 shadow-2xl">
                      <div className="flex items-center justify-between border-b border-white/5 pb-3">
                        <span className="font-serif text-sm font-semibold text-zinc-200">
                          {language === 'AZ' ? 'Qiymət Cədvəli' : 'Tariff Summary'}
                        </span>
                        <div className="flex items-center space-x-1.5 bg-zinc-950 px-2 py-1 rounded text-[10px] font-mono text-zinc-400 uppercase font-semibold border border-white/5">
                          <span>{currency}</span>
                          <span className="text-amber-500">{CURRENCY_SYMBOLS[currency]}</span>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs font-light">
                        {activeRoom ? (
                          <>
                            {/* Room base rent */}
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="block font-medium text-zinc-200">{activeRoom.name}</span>
                                <span className="text-zinc-550 text-[10px]">
                                  {formatPrice(activeRoom.pricePerNight)} x {nights} {language === 'AZ' ? 'gecə' : 'nights'}
                                </span>
                              </div>
                              <span className="font-semibold text-zinc-100">{formatPrice(roomCost)}</span>
                            </div>

                            {/* Extra packs if chosen */}
                            {selectedExtras.length > 0 && (
                              <div className="space-y-1 pb-3 border-b border-dashed border-white/10">
                                <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider mt-2">
                                  {language === 'AZ' ? 'ƏLAVƏ VIP XİDMƏTLƏR' : 'BESPOKE EXTRAS'}
                                </div>
                                {selectedExtras.map((extraId) => {
                                  const s = extraServices.find((e) => e.id === extraId);
                                  if (!s) return null;
                                  
                                  let finalServiceCost = s.price;
                                  let mathStr = formatPrice(s.price);
                                  if (s.type === 'daily') {
                                    finalServiceCost = s.price * nights;
                                    mathStr = `${formatPrice(s.price)} x ${nights} g`;
                                  } else if (s.type === 'per_person') {
                                    finalServiceCost = s.price * guests;
                                    mathStr = `${formatPrice(s.price)} x ${guests} n`;
                                  }

                                  return (
                                    <div key={extraId} className="flex justify-between items-baseline text-neutral-400">
                                      <span>{s.name} <span className="text-[10px] text-zinc-550 truncate">({mathStr})</span></span>
                                      <span>{formatPrice(finalServiceCost)}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}

                            {/* Tax block */}
                            <div className="flex justify-between items-baseline pt-2">
                              <span className="text-zinc-400">{language === 'AZ' ? 'ƏDV (18% daxil)' : 'VAT Tax (18% incl.)'}</span>
                              <span className="font-semibold text-zinc-400">{formatPrice(tax)}</span>
                            </div>

                            {/* Final grand total */}
                            <div className="border-t border-white/10 pt-3 flex justify-between items-baseline mt-4">
                              <span className="font-serif text-sm font-semibold text-zinc-200">{language === 'AZ' ? 'Cəmi Məbləğ' : 'Total Price'}</span>
                              <span className="font-sans text-xl font-bold text-amber-500">{formatPrice(total)}</span>
                            </div>
                          </>
                        ) : (
                          <div className="text-center py-6 text-zinc-500 text-xs italic">
                            {language === 'AZ' ? 'Zəhmət olmasa yuxarıdan hər hansı bir otaq seçin' : 'Choose a suite class above to evaluate daily values.'}
                          </div>
                        )}
                      </div>

                      {/* Navigation buttons for Step movements */}
                      {!confirmedBookingId && (
                        <div className="grid grid-cols-2 gap-3 pt-6 border-t border-white/10">
                          <button
                            type="button"
                            id="btn-wizard-back"
                            onClick={handlePrevStep}
                            disabled={step === 1}
                            className={`flex items-center justify-center space-x-1.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                              step === 1
                                ? 'border-zinc-800 text-zinc-650 cursor-not-allowed opacity-40'
                                : 'border-white/10 text-white hover:bg-zinc-800/40'
                            }`}
                          >
                            <ChevronLeft className="h-4 w-4" />
                            <span>{language === 'AZ' ? 'Geri' : 'Back'}</span>
                          </button>

                          <button
                            type="button"
                            id="btn-wizard-next"
                            onClick={handleNextStep}
                            disabled={step === 4}
                            className={`flex items-center justify-center space-x-1.5 p-3 rounded-xl text-xs font-bold text-neutral-950 cursor-pointer bg-amber-600 hover:bg-amber-500 ${
                              step === 4 ? 'opacity-40 cursor-not-allowed' : ''
                            }`}
                          >
                            <span>{language === 'AZ' ? 'Növbəti' : 'Continue'}</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      )}

                    </div>
                  </div>

                </div>
              ) : (
                
                /* ELEGANT DIGITAL INVOICE PASS TICKET & CONFIRMATION */
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', duration: 0.8 }}
                  className="max-w-2xl mx-auto rounded-2xl relative overflow-hidden pointer-events-auto"
                >
                  
                  {/* Luxury Digital Ticket */}
                  <div className="bg-white text-zinc-950 p-6 sm:p-8 rounded-2xl relative shadow-2xl overflow-hidden border border-amber-900/10">
                    
                    {/* Golden jagged ticket margins decoratives */}
                    <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />
                    
                    {/* Circle bites on the sides of ticket */}
                    <div className="absolute top-1/2 -left-3 h-6 w-6 rounded-full bg-neutral-900 -translate-y-1/2 shadow-inner" />
                    <div className="absolute top-1/2 -right-3 h-6 w-6 rounded-full bg-neutral-900 -translate-y-1/2 shadow-inner" />

                    {/* Success Icon */}
                    <div className="text-center pb-6 border-b border-dashed border-neutral-200">
                      <div className="mx-auto h-12 w-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 mb-3 animate-bounce">
                        <CheckCircle className="h-6 w-6" />
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-zinc-900">
                        {language === 'AZ' ? 'Rezervasiya Təsdiq Edildi!' : 'Reservation Secured!'}
                      </h3>
                      <p className="text-xs text-neutral-500 font-light mt-1 uppercase tracking-widest font-mono">
                        {language === 'AZ' ? 'ÖN SİFARİŞ SƏNƏDİ' : 'PRE-BOOKING TICKET PASS'}
                      </p>
                    </div>

                    {/* Receipt Details Grid */}
                    <div className="py-6 grid grid-cols-2 gap-y-4 gap-x-6 text-xs text-neutral-600 font-light">
                      <div>
                        <span className="text-neutral-400 block tracking-wider uppercase text-[9px] font-bold">{language === 'AZ' ? 'Rezerv Kodu' : 'Order ID'}</span>
                        <span className="font-mono font-bold text-zinc-900 text-sm">{confirmedBookingId}</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 block tracking-wider uppercase text-[9px] font-bold">{language === 'AZ' ? 'Tarix' : 'Invoice Date'}</span>
                        <span className="font-semibold text-zinc-800">{new Date().toLocaleDateString(language === 'AZ' ? 'az-AZ' : 'en-US')}</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 block tracking-wider uppercase text-[9px] font-bold">{language === 'AZ' ? 'Qonaq' : 'Guest Name'}</span>
                        <span className="font-semibold text-zinc-800">{fullName}</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 block tracking-wider uppercase text-[9px] font-bold">{language === 'AZ' ? 'Otaq növü' : 'Selected Room'}</span>
                        <span className="font-semibold text-zinc-800">{activeRoom?.name}</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 block tracking-wider uppercase text-[9px] font-bold">{language === 'AZ' ? 'Giriş / Çıxış' : 'Check-In / Out'}</span>
                        <span className="font-semibold text-zinc-800">{checkIn} — {checkOut} ({nights} {language === 'AZ' ? 'gecə' : 'nights'})</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 block tracking-wider uppercase text-[9px] font-bold">{language === 'AZ' ? 'Qonaqlar' : 'Guests Count'}</span>
                        <span className="font-semibold text-zinc-800">{guests} {language === 'AZ' ? 'nəfər' : 'guests'}</span>
                      </div>
                    </div>

                    {/* Services and calculation details */}
                    <div className="p-4 bg-neutral-50 rounded-xl space-y-2 border border-neutral-100 text-xs">
                      <div className="flex justify-between text-neutral-500">
                        <span>{language === 'AZ' ? 'Otaq üzrə ödəniş' : 'Room Base Rate'}</span>
                        <span className="font-semibold text-zinc-900">{formatPrice(roomCost)}</span>
                      </div>
                      {selectedExtras.length > 0 && (
                        <div className="flex justify-between text-neutral-500">
                          <span>{language === 'AZ' ? 'Əlavə VIP xidmətlər' : 'Add-On Extras Total'}</span>
                          <span className="font-semibold text-zinc-900">{formatPrice(extrasCost)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-neutral-500">
                        <span>{language === 'AZ' ? 'ƏDV (18%)' : 'Azerbaijan VAT (18%)'}</span>
                        <span className="font-semibold text-zinc-900">{formatPrice(tax)}</span>
                      </div>
                      <div className="flex justify-between text-sm pt-2 border-t border-neutral-200 font-bold text-zinc-950 font-serif">
                        <span>{language === 'AZ' ? 'Toplam Ödəniləcək' : 'Grand Total Due'}</span>
                        <span className="text-amber-800 text-lg font-sans">{formatPrice(total)}</span>
                      </div>
                    </div>

                    {/* Integrated offline Vector QR Pass */}
                    <div className="pt-6 mt-6 border-t border-dashed border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="text-center sm:text-left">
                        <span className="font-bold text-zinc-950 text-xs uppercase block mb-1">
                          {language === 'AZ' ? 'SÜRƏTLİ GİRİŞ KEÇİDİ' : 'EXPRESS CHECK-IN'}
                        </span>
                        <p className="text-neutral-500 text-[10px] max-w-xs font-light leading-relaxed">
                          {language === 'AZ'
                            ? 'Otelə yaxınlaşdıqda bu QR kodu resepsiyona təqdim etməklə saniyələr içində qeydiyyatdan keçə bilərsiniz.'
                            : 'Present this digital boarding QR code upon arrival for an seamless, keyless check-in process.'}
                        </p>
                      </div>

                      {/* Clean Custom SVG QR Code vector representation */}
                      <div className="h-24 w-24 bg-neutral-950 p-2.5 rounded-xl flex items-center justify-center shrink-0 border border-neutral-100 shadow-inner">
                        <svg viewBox="0 0 100 100" className="h-full w-full fill-amber-500">
                          <path d="M 0,0 H 30 V 30 H 0 Z M 10,10 H 20 V 20 H 10 Z m 60,-10 h 30 V 30 H 70 Z M 80,10 H 90 V 20 H 80 Z M 0,70 H 30 V 100 H 0 Z M 10,80 H 20 V 90 H 10 Z m 60,-10 h 10 V 80 H 70 Z m 10,10 h 10 V 90 H 80 Z m 10,-10 h 10 V 80 H 90 Z M 70,90 H 80 V 100 H 70 Z M 90,90 H 100 V 100 H 90 Z M 40,0 H 50 V 10 H 40 Z m 10,10 H 60 V 20 H 50 Z M 30,30 H 40 V 40 H 30 Z m 10,10 H 50 V 50 H 40 Z m 20,0 H 70 V 50 H 60 Z M 45,30 H 55 V 40 H 45 Z M 50,70 H 60 V 80 H 50 Z m -10,10 H 50 V 90 H 40 Z m 0,10 H 50 V 100 H 40 Z" />
                        </svg>
                      </div>
                    </div>

                  </div>

                  {/* Print and Repeat Options */}
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => window.print()}
                      className="flex-1 bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-white font-bold p-3 py-3.5 rounded-xl text-xs flex items-center justify-center space-x-2 cursor-pointer transition-colors"
                    >
                      <FileText className="h-4.5 w-4.5" />
                      <span>{language === 'AZ' ? 'Çap Et və ya PDF Saxla' : 'Print Receipt / Save PDF'}</span>
                    </button>

                    <button
                      onClick={handleRestart}
                      className="flex-1 bg-amber-600 hover:bg-amber-500 text-neutral-950 font-bold p-3 py-3.5 rounded-xl text-xs flex items-center justify-center space-x-2 cursor-pointer transition-colors"
                    >
                      <Clock className="h-4.5 w-4.5" />
                      <span>{language === 'AZ' ? 'Yeni Rezervasiya Et' : 'Book Another Room'}</span>
                    </button>
                  </div>

                </motion.div>
                
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
