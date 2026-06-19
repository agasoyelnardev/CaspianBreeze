/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomsList from './components/RoomsList';
import BookingForm from './components/BookingForm';
import Amenities from './components/Amenities';
import Testimonials from './components/Testimonials';
import FAQAndContact from './components/FAQAndContact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import AuthModal from './components/AuthModal';
import AdminPanel from './components/AdminPanel';

import { ROOMS_DATA, EXTRA_SERVICES, INITIAL_TESTIMONIALS } from './data/roomsData';
import { Currency, RoomCategory, Testimonial, Room } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('AZN');
  const [language, setLanguage] = useState<'AZ' | 'EN'>('AZ');
  
  // Central Rooms state to enable instantaneous visual CRUD changes!
  const [rooms, setRooms] = useState<Room[]>(ROOMS_DATA);

  // User session state
  const [user, setUser] = useState<{ name: string; role: 'admin' | 'user' } | null>(null);

  // Modals triggers
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Shared booking engine states
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  
  // Custom filter bounds preset by Hero fast-search
  const [presetCategory, setPresetCategory] = useState<RoomCategory>('all');
  const [presetGuests, setPresetGuests] = useState<number>(0);

  // Mutable reviews list to enable real-time rating recalculations
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);

  // Success alert/toast state
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleCheckAvailability = (filters: {
    checkIn: string;
    checkOut: string;
    guests: number;
    category: RoomCategory;
  }) => {
    setPresetCategory(filters.category);
    setPresetGuests(filters.guests);
    
    // Direct visual scroll to catalog
    const ele = document.getElementById('rooms');
    if (ele) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = ele.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

    triggerToast(
      language === 'AZ'
        ? `Axtarış yerinə yetirildi: ${filters.guests} qonaq və ${filters.category.toUpperCase()} otağı süzüldü.`
        : `Preferences compiled: Showing ${filters.category.toUpperCase()} matching ${filters.guests} guests.`
    );
  };

  const handleSelectRoomForBooking = (roomId: string) => {
    setSelectedRoomId(roomId);

    // Direct scroll to booking wizard
    const ele = document.getElementById('booking-wizard');
    if (ele) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = ele.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }

    triggerToast(
      language === 'AZ'
        ? 'Otaq seçildi. Hesablayıcı bölməsindən tarixləri təsdiqləyin.'
        : 'Suite class pre-selected! Complete check-in details inside reservation wizard.'
    );
  };

  const handleAddTestimonial = (newTest: Omit<Testimonial, 'id' | 'date'>) => {
    const formattedDate = new Date().toLocaleDateString(language === 'AZ' ? 'az-AZ' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const populatedTest: Testimonial = {
      ...newTest,
      id: `t-custom-${Date.now()}`,
      date: formattedDate,
    };

    setTestimonials((prev) => [populatedTest, ...prev]);
    triggerToast(
      language === 'AZ'
        ? 'Təşəkkür edirik! Rəyiniz qəbul olundu.'
        : 'Feedback registered successfully!'
    );
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans antialiased overflow-x-hidden selection:bg-amber-600/30 selection:text-amber-200">
      
      {/* Floating success feedback banner toasts */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className="bg-amber-950 border border-amber-500/30 text-amber-300 font-sans text-xs px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-2.5 max-w-sm">
            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
            <span className="font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Primary Sticky Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCurrency={selectedCurrency}
        setSelectedCurrency={setSelectedCurrency}
        language={language}
        setLanguage={setLanguage}
        user={user}
        onLogout={() => {
          setUser(null);
          triggerToast(language === 'AZ' ? 'Çıxış edildi.' : 'Signed out successfully.');
        }}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Sections */}
      <Hero
        onCheckAvailability={handleCheckAvailability}
        language={language}
      />

      <RoomsList
        rooms={rooms}
        currency={selectedCurrency}
        onSelectRoomForBooking={handleSelectRoomForBooking}
        language={language}
        presetCategory={presetCategory}
        presetGuests={presetGuests}
      />

      <Amenities
        language={language}
      />

      <BookingForm
        rooms={rooms}
        extraServices={EXTRA_SERVICES}
        selectedRoomId={selectedRoomId}
        setSelectedRoomId={setSelectedRoomId}
        currency={selectedCurrency}
        language={language}
        onBookingSuccess={() =>
          triggerToast(language === 'AZ' ? 'Rezervasiya qeydiyyata alındı!' : 'Reservation secured successfully!')
        }
      />

      <Testimonials
        testimonials={testimonials}
        onAddTestimonial={handleAddTestimonial}
        language={language}
      />

      <FAQAndContact
        language={language}
      />

      {/* Footer */}
      <Footer
        language={language}
        setActiveTab={setActiveTab}
      />

      {/* Elegant Virtual Butler Chatbot */}
      <Chatbot language={language} />

      {/* Login & Register Modal Popup Component */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        language={language}
        onLoginSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          triggerToast(
            language === 'AZ' 
              ? `Xoş gəldiniz, ${loggedInUser.name}! Giriş uğurludur.` 
              : `Welcome, ${loggedInUser.name}! Login successful.`
          );
        }}
      />

      {/* High-fidelity Visual Admin Dashboard CRUD Sandbox Panel */}
      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        language={language}
        rooms={rooms}
        setRooms={setRooms}
        currency={selectedCurrency}
      />

    </div>
  );
}
