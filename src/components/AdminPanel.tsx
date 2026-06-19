import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Plus, Edit2, Trash2, Check, AlertCircle, 
  Bed, DollarSign, Users, Eye, Coffee, FileText, 
  Calendar, MessageSquare, ChevronDown, CheckCircle2, ShieldCheck, RefreshCw
} from 'lucide-react';
import { Room, Currency, CURRENCY_SYMBOLS, RoomCategory } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'AZ' | 'EN';
  rooms: Room[];
  setRooms: React.Dispatch<React.SetStateAction<Room[]>>;
  currency: Currency;
}

interface MockBooking {
  id: string;
  customerName: string;
  email: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  totalCost: number;
  status: 'Gözləyir' | 'Təsdiqlənib' | 'Ləğv edilib';
}

interface MockInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  date: string;
  isRead: boolean;
}

export default function AdminPanel({ isOpen, onClose, language, rooms, setRooms, currency }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'rooms' | 'bookings' | 'inquiries'>('rooms');
  
  // Local state for interactive mock bookings
  const [bookings, setBookings] = useState<MockBooking[]>([
    {
      id: 'B-1029',
      customerName: 'Elnar Ağasoy',
      email: 'agasoyelnar@gmail.com',
      roomName: 'Xəzər Sultan Penthouse',
      checkIn: '2026-06-20',
      checkOut: '2026-06-25',
      totalCost: 6000,
      status: 'Təsdiqlənib'
    },
    {
      id: 'B-1030',
      customerName: 'Aysel Məmmədova',
      email: 'aysel.m@mail.ru',
      roomName: 'Caspian Sunset Panorama Suite',
      checkIn: '2026-07-01',
      checkOut: '2026-07-04',
      totalCost: 1650,
      status: 'Gözləyir'
    },
    {
      id: 'B-1031',
      customerName: 'John Doe',
      email: 'john.doe@gmail.com',
      roomName: 'Royal Deluxe Sea View',
      checkIn: '2026-06-28',
      checkOut: '2026-06-30',
      totalCost: 700,
      status: 'Ləğv edilib'
    }
  ]);

  // Local state for interactive mock messages/inquiries
  const [inquiries, setInquiries] = useState<MockInquiry[]>([
    {
      id: 'I-01',
      name: 'Rəşad Əliyev',
      email: 'rashad@alizadeh.az',
      phone: '+994 50 123 45 67',
      subject: 'Toy tədbiri üçün rezervasiya',
      message: 'Salam, avqust ayında Caspian Breeze-də 120 nəfərlik açıq havada toy məclisi keçirmək istəyirik. Şəraiti süzgəcdən keçirmək olar?',
      date: '16.06.2026',
      isRead: false
    },
    {
      id: 'I-02',
      name: 'Elena Rostova',
      email: 'elena.rost@travel.ru',
      phone: '+7 901 234 56 78',
      subject: 'Korporativ Əməkdaşlıq',
      message: 'Do you offer special prices for travel agencies during winter season or block reservations?',
      date: '15.06.2026',
      isRead: true
    }
  ]);

  // Form States for Rooms (Add/Edit)
  const [isEditing, setIsEditing] = useState(false);
  const [editRoomId, setEditRoomId] = useState<string | null>(null);
  
  const [roomName, setRoomName] = useState('');
  const [roomDesc, setRoomDesc] = useState('');
  const [roomCategory, setRoomCategory] = useState<RoomCategory>('suite');
  const [roomPrice, setRoomPrice] = useState(250);
  const [roomSize, setRoomSize] = useState(80);
  const [roomMaxGuests, setRoomMaxGuests] = useState(4);
  const [roomBedType, setRoomBedType] = useState('1x Ultra King Size');
  const [roomView, setRoomView] = useState('Xəzər Dənizinə Panoramik Mənzərə');
  const [roomImage, setRoomImage] = useState('https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1200');

  const handleOpenAdd = () => {
    setIsEditing(true);
    setEditRoomId(null);
    setRoomName('');
    setRoomDesc('');
    setRoomCategory('suite');
    setRoomPrice(180);
    setRoomSize(65);
    setRoomMaxGuests(2);
    setRoomBedType('1x King Size');
    setRoomView('Dəniz və Hovuz Mənzərəsi');
    setRoomImage('https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1200');
  };

  const handleOpenEdit = (room: Room) => {
    setIsEditing(true);
    setEditRoomId(room.id);
    setRoomName(room.name);
    setRoomDesc(room.description);
    setRoomCategory(room.category);
    setRoomPrice(room.pricePerNight);
    setRoomSize(room.size);
    setRoomMaxGuests(room.maxOccupancy);
    setRoomBedType(room.bedType);
    setRoomView(room.viewType);
    setRoomImage(room.images[0] || 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80&w=1200');
  };

  const handleDeleteRoom = (id: string) => {
    if (confirm(language === 'AZ' ? 'Bu otağı silməkdən əminsiniz?' : 'Are you sure you want to delete this room?')) {
      setRooms(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();

    if (!roomName || !roomDesc) {
      alert(language === 'AZ' ? 'Zəhmət olmasa, vacib sahələri doldurun!' : 'Please fill in name and description!');
      return;
    }

    if (editRoomId) {
      // Edit mode
      setRooms(prev => prev.map(r => {
        if (r.id === editRoomId) {
          return {
            ...r,
            name: roomName,
            description: roomDesc,
            category: roomCategory,
            pricePerNight: Number(roomPrice),
            size: Number(roomSize),
            maxOccupancy: Number(roomMaxGuests),
            bedType: roomBedType,
            viewType: roomView,
            images: [roomImage, ...r.images.slice(1)]
          };
        }
        return r;
      }));
    } else {
      // Add mode
      const newRoom: Room = {
        id: `room-${Date.now()}`,
        name: roomName,
        description: roomDesc,
        category: roomCategory,
        pricePerNight: Number(roomPrice),
        size: Number(roomSize),
        maxOccupancy: Number(roomMaxGuests),
        bedType: roomBedType,
        images: [roomImage],
        amenities: [
          { icon: 'Wifi', label: 'Wi-Fi 6' },
          { icon: 'Coffee', label: 'Nespresso Espresso' },
          { icon: 'Tv', label: 'OLED Smart TV' }
        ],
        rating: 5.0,
        reviewsCount: 1,
        availability: true,
        viewType: roomView
      };
      setRooms(prev => [newRoom, ...prev]);
    }

    setIsEditing(false);
  };

  const handleToggleBookingStatus = (id: string, newStatus: 'Təsdiqlənib' | 'Ləğv edilib') => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  const handleToggleInquiryRead = (id: string) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, isRead: !i.isRead } : i));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-6 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md"
          />

          {/* Admin Container Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            className="relative w-full h-full md:h-[90vh] max-w-6xl md:rounded-2xl border border-zinc-800 bg-zinc-950 flex flex-col shadow-2xl z-20 overflow-hidden"
          >
            {/* Header section with admin badge */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/40">
              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold tracking-wider text-amber-100 uppercase">
                    {language === 'AZ' ? 'İDARƏETMƏ PANELI' : 'ADMIN CONTROL CENTER'}
                  </h2>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-mono">
                    {language === 'AZ' ? 'Dəyişikliklər birbaşa vizual olaraq tətbiq olunur' : 'Changes rendered instantly on UI'}
                  </p>
                </div>
              </div>
              <button
                id="admin-panel-close-btn"
                onClick={onClose}
                className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Middle Nav Row */}
            <div className="flex flex-wrap items-center justify-between px-6 py-2.5 bg-zinc-900/60 border-b border-zinc-900 gap-2">
              <div className="flex space-x-2">
                <button
                  id="tab-btn-rooms"
                  onClick={() => { setActiveTab('rooms'); setIsEditing(false); }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 ${
                    activeTab === 'rooms' 
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-lg shadow-amber-500/20' 
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  <Bed className="h-3.5 w-3.5" />
                  <span>{language === 'AZ' ? 'Otaqlar' : 'Rooms (CRUD)'}</span>
                </button>
                <button
                  id="tab-btn-bookings"
                  onClick={() => { setActiveTab('bookings'); setIsEditing(false); }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 ${
                    activeTab === 'bookings' 
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-lg shadow-amber-500/20' 
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{language === 'AZ' ? 'Rezervlər' : 'Bookings'}</span>
                  <span className="bg-zinc-950 text-amber-400 text-[10px] px-1.5 py-0.2 rounded-full font-bold ml-1 border border-amber-500/20">
                    2
                  </span>
                </button>
                <button
                  id="tab-btn-inquiries"
                  onClick={() => { setActiveTab('inquiries'); setIsEditing(false); }}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 ${
                    activeTab === 'inquiries' 
                      ? 'bg-amber-500 text-neutral-950 font-bold shadow-lg shadow-amber-500/20' 
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{language === 'AZ' ? 'Müraciətlər' : 'Contact Forms'}</span>
                  <span className="bg-zinc-950 text-amber-400 text-[10px] px-1.5 py-0.2 rounded-full font-bold ml-1 border border-amber-500/20">
                    1
                  </span>
                </button>
              </div>

              {activeTab === 'rooms' && !isEditing && (
                <button
                  id="btn-add-new-room"
                  onClick={handleOpenAdd}
                  className="bg-zinc-900 hover:bg-zinc-800 border border-amber-500/30 text-amber-400 font-semibold text-xs px-3.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all active:scale-95"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{language === 'AZ' ? 'Yeni Otaq Əlavə Et' : 'Add New Room'}</span>
                </button>
              )}
            </div>

            {/* Dashboard Content Client Area */}
            <div className="flex-1 overflow-y-auto p-6 bg-[#0c0c0c]">
              
              {/* TAB 1: ROOMS GRID & EDITOR */}
              {activeTab === 'rooms' && (
                <div>
                  {isEditing ? (
                    // Elegant Room Creator/Editor Form
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="max-w-2xl mx-auto bg-zinc-900/50 border border-zinc-800 rounded-xl p-6"
                    >
                      <div className="flex items-center justify-between mb-5 pb-3 border-b border-zinc-800">
                        <h3 className="font-serif text-sm font-bold tracking-wider text-amber-200">
                          {editRoomId 
                            ? (language === 'AZ' ? 'OTAĞI REDAKTƏ ET' : 'EDIT ROOM ENTRY') 
                            : (language === 'AZ' ? 'YENI OTAQ YARAT' : 'CREATE NEW ROOM')}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setIsEditing(false)}
                          className="text-xs text-zinc-400 hover:text-white"
                        >
                          {language === 'AZ' ? 'Geri qayıt' : 'Cancel'}
                        </button>
                      </div>

                      <form onSubmit={handleSaveRoom} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Otaq adı' : 'Room Name'} *
                            </label>
                            <input
                              type="text"
                              required
                              value={roomName}
                              onChange={e => setRoomName(e.target.value)}
                              placeholder="Məs. Royal Vista King Room"
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Kateqoriya' : 'Category'}
                            </label>
                            <select
                              value={roomCategory}
                              onChange={e => setRoomCategory(e.target.value as RoomCategory)}
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            >
                              <option value="luxury">Standart Luxury</option>
                              <option value="suite">Deluxe Suite</option>
                              <option value="penthouse">Penthouse</option>
                              <option value="villa">Luxury Villa</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Bir gecəlik qiymət' : 'Price per Night'} ({CURRENCY_SYMBOLS[currency]})
                            </label>
                            <input
                              type="number"
                              required
                              value={roomPrice}
                              onChange={e => setRoomPrice(Number(e.target.value))}
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Sahəsi (m²)' : 'Size (sqm)'}
                            </label>
                            <input
                              type="number"
                              value={roomSize}
                              onChange={e => setRoomSize(Number(e.target.value))}
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Maksimum Qonaq Sayı' : 'Max Guests'}
                            </label>
                            <input
                              type="number"
                              value={roomMaxGuests}
                              onChange={e => setRoomMaxGuests(Number(e.target.value))}
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Yataq növü' : 'Bed Type'}
                            </label>
                            <input
                              type="text"
                              value={roomBedType}
                              onChange={e => setRoomBedType(e.target.value)}
                              placeholder="1x King Bed və s."
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Pəncərə Mənzərəsi' : 'View Type'}
                            </label>
                            <input
                              type="text"
                              value={roomView}
                              onChange={e => setRoomView(e.target.value)}
                              placeholder="Xəzər Dənizinə Möhtəşəm Panoramik Mənzərə"
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Şəkil URL ünvanı' : 'Image URL'}
                            </label>
                            <input
                              type="text"
                              value={roomImage}
                              onChange={e => setRoomImage(e.target.value)}
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 px-3 py-2 text-xs text-white outline-none focus:border-amber-500 font-mono"
                            />
                          </div>

                          <div className="md:col-span-2">
                            <label className="block text-[10px] uppercase font-bold tracking-wider text-zinc-400 mb-1">
                              {language === 'AZ' ? 'Dərin Təsvir / Açıqlama' : 'Detailed Description'} *
                            </label>
                            <textarea
                              rows={3}
                              required
                              value={roomDesc}
                              onChange={e => setRoomDesc(e.target.value)}
                              placeholder="Otağın incəlikləri barədə bəhs edin..."
                              className="w-full rounded-lg bg-zinc-950 border border-zinc-800 p-3 text-xs text-white outline-none focus:border-amber-500"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end space-x-3 pt-3 border-t border-zinc-800">
                          <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white px-4 py-2 rounded-lg text-xs"
                          >
                            {language === 'AZ' ? 'Ləğv Et' : 'Cancel'}
                          </button>
                          <button
                            type="submit"
                            className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold px-5 py-2 rounded-lg text-xs"
                          >
                            {language === 'AZ' ? 'Yadda Saxla' : 'Save Entry'}
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  ) : (
                    // Interactive Rooms Table View with Delete & Edit
                    <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/10">
                      <table className="w-full text-left text-xs text-zinc-300">
                        <thead className="bg-zinc-900/60 text-[10px] uppercase font-mono tracking-wider text-amber-500/80 border-b border-zinc-800">
                          <tr>
                            <th className="p-4">{language === 'AZ' ? 'Otaq / Tip' : 'Room Class'}</th>
                            <th className="p-4">{language === 'AZ' ? 'Kateqoriya' : 'Category'}</th>
                            <th className="p-4">{language === 'AZ' ? 'Qiymət' : 'Nightly Price'}</th>
                            <th className="p-4">{language === 'AZ' ? 'Tutum' : 'Occupancy'}</th>
                            <th className="p-4">{language === 'AZ' ? 'Sahə' : 'Size'}</th>
                            <th className="p-4">{language === 'AZ' ? 'Əməliyyatlar' : 'Actions'}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                          {rooms.map(room => (
                            <tr key={room.id} className="hover:bg-zinc-900/20 transition-colors">
                              <td className="p-4">
                                <div className="flex items-center space-x-3">
                                  <img 
                                    src={room.images[0]} 
                                    alt={room.name} 
                                    className="h-10 w-16 object-cover rounded border border-zinc-800"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div>
                                    <span className="font-serif text-sm font-semibold text-zinc-100 block">{room.name}</span>
                                    <span className="text-[10px] text-zinc-500 block">{room.bedType}</span>
                                  </div>
                                </div>
                              </td>
                              <td className="p-4">
                                <span className="bg-zinc-850 px-2.5 py-1 rounded text-[10px] uppercase tracking-wider font-semibold border border-zinc-800">
                                  {room.category}
                                </span>
                              </td>
                              <td className="p-4 font-mono font-medium text-amber-300">
                                {room.pricePerNight} {CURRENCY_SYMBOLS[currency]}
                              </td>
                              <td className="p-4 flex items-center space-x-1 mt-3">
                                <Users className="h-3.5 w-3.5 text-zinc-500" />
                                <span>{room.maxOccupancy} {language === 'AZ' ? 'nəfər' : 'guests'}</span>
                              </td>
                              <td className="p-4">
                                {room.size} m²
                              </td>
                              <td className="p-4">
                                <div className="flex space-x-2">
                                  <button
                                    id={`edit-room-btn-${room.id}`}
                                    onClick={() => handleOpenEdit(room)}
                                    className="p-1 px-2 space-x-1 border border-zinc-800 hover:border-amber-500/50 hover:bg-amber-500/10 text-amber-400 rounded-lg flex items-center transition-all bg-zinc-950"
                                  >
                                    <Edit2 className="h-3 w-3" />
                                    <span className="text-[10px]">{language === 'AZ' ? 'Dəyiş' : 'Edit'}</span>
                                  </button>
                                  <button
                                    id={`delete-room-btn-${room.id}`}
                                    onClick={() => handleDeleteRoom(room.id)}
                                    className="p-1 px-2 space-x-1 border border-zinc-800 hover:border-red-500/50 hover:bg-red-500/10 text-red-400 rounded-lg flex items-center transition-all bg-zinc-950"
                                  >
                                    <Trash2 className="h-3 w-3" />
                                    <span className="text-[10px]">{language === 'AZ' ? 'Sil' : 'Del'}</span>
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: ACTIVE BOOKINGS MANAGER */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  <div className="bg-zinc-900/30 border border-amber-500/20 rounded-xl p-4 flex items-center space-x-3 text-xs mb-4 text-amber-300">
                    <AlertCircle className="h-4 w-4 text-amber-500 shrink-0" />
                    <p className font-light>
                      {language === 'AZ' 
                        ? 'Buradakı rezervasiyalara nəzarət backend rolları ilə tam bağlı şəkildə əlaqələndiriləcək.'
                        : 'Simulated bookings database connection dashboard. Ideal for connecting with CaspianBreeze.Backend.'}
                    </p>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900/10">
                    <table className="w-full text-left text-xs text-zinc-300">
                      <thead className="bg-zinc-900/60 text-[10px] uppercase font-mono tracking-wider text-amber-500 border-b border-zinc-800">
                        <tr>
                          <th className="p-4">ID</th>
                          <th className="p-4">{language === 'AZ' ? 'Müştəri' : 'Client'}</th>
                          <th className="p-4">{language === 'AZ' ? 'Otaq / Süit' : 'Room Class'}</th>
                          <th className="p-4">{language === 'AZ' ? 'Tarixlər' : 'Interval'}</th>
                          <th className="p-4">{language === 'AZ' ? 'Ümumi Qiymət' : 'Total Price'}</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">{language === 'AZ' ? 'Əməliyyat' : 'Actions'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900">
                        {bookings.map(book => (
                          <tr key={book.id} className="hover:bg-zinc-900/20 transition-colors">
                            <td className="p-4 font-mono font-bold text-amber-400">{book.id}</td>
                            <td className="p-4">
                              <div className="font-semibold">{book.customerName}</div>
                              <div className="text-[10px] text-zinc-500">{book.email}</div>
                            </td>
                            <td className="p-4 font-serif text-sm font-light">{book.roomName}</td>
                            <td className="p-4 font-mono text-[11px] text-zinc-400">
                              {book.checkIn} / {book.checkOut}
                            </td>
                            <td className="p-4 font-mono text-white text-xs font-semibold">
                              {book.totalCost} {CURRENCY_SYMBOLS[currency]}
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                book.status === 'Təsdiqlənib' 
                                  ? 'bg-emerald-950/50 border border-emerald-500/30 text-emerald-300'
                                  : book.status === 'Ləğv edilib'
                                  ? 'bg-red-950/50 border border-red-500/30 text-red-300'
                                  : 'bg-amber-950/50 border border-amber-500/30 text-amber-300'
                              }`}>
                                {book.status}
                              </span>
                            </td>
                            <td className="p-4">
                              {book.status === 'Gözləyir' && (
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => handleToggleBookingStatus(book.id, 'Təsdiqlənib')}
                                    className="p-1 px-2 bg-emerald-900/30 hover:bg-emerald-800/30 text-emerald-400 border border-emerald-800/40 rounded transition-colors text-[10px]"
                                  >
                                    {language === 'AZ' ? 'Təsdiqlə' : 'Approve'}
                                  </button>
                                  <button
                                    onClick={() => handleToggleBookingStatus(book.id, 'Ləğv edilib')}
                                    className="p-1 px-2 bg-red-950/30 hover:bg-red-900/30 text-red-400 border border-red-900/40 rounded transition-colors text-[10px]"
                                  >
                                    {language === 'AZ' ? 'Ləğv Et' : 'Cancel'}
                                  </button>
                                </div>
                              )}
                              {book.status !== 'Gözləyir' && (
                                <span className="text-[10px] text-zinc-500">-</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 3: CONTACT FORM SUBMISSIONS */}
              {activeTab === 'inquiries' && (
                <div className="space-y-4">
                  {inquiries.map(inq => (
                    <div 
                      key={inq.id}
                      className={`border p-5 rounded-xl transition-colors ${
                        inq.isRead 
                          ? 'bg-neutral-900/20 border-zinc-800/60' 
                          : 'bg-zinc-900/40 border-amber-500/25 shadow-md shadow-amber-500/5'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <div className="flex items-center space-x-2.5">
                          {!inq.isRead && (
                            <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                          )}
                          <span className="font-serif text-sm font-semibold">{inq.name}</span>
                          <span className="font-mono text-[10px] text-zinc-500">({inq.date})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleToggleInquiryRead(inq.id)}
                            className="text-[10px] uppercase font-extrabold tracking-widest text-zinc-400 hover:text-white border border-zinc-800 px-2 py-0.5 rounded bg-zinc-950 transition-colors"
                          >
                            {inq.isRead ? (language === 'AZ' ? 'Oxunmadı' : 'Mark Unread') : (language === 'AZ' ? 'Oxundu et' : 'Mark Read')}
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-zinc-400 border-b border-zinc-800/50 pb-2 mb-2 font-mono">
                        <div>Email: <span className="text-zinc-200">{inq.email}</span></div>
                        <div>{language === 'AZ' ? 'Telefon' : 'Phone'}: <span className="text-zinc-200">{inq.phone}</span></div>
                        <div className="sm:col-span-2">
                          {language === 'AZ' ? 'Başlıq' : 'Subject'}: <span className="text-amber-300 font-serif text-xs">{inq.subject}</span>
                        </div>
                      </div>

                      <p className="text-xs text-zinc-300 font-light leading-relaxed whitespace-pre-line">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            </div>

            {/* Simulated actions footer info */}
            <div className="px-6 py-3 border-t border-zinc-900 bg-zinc-950 flex items-center justify-between text-[10px] text-zinc-500">
              <span>Caspian Breeze Resort & Spa - Unified Headless CMS</span>
              <span className="flex items-center gap-1">
                <RefreshCw className="h-3 w-3 text-amber-500 animate-spin" />
                {language === 'AZ' ? 'Görünüş rejimində əməliyyat' : 'Interactive Sandbox'}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
