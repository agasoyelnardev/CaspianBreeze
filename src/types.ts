/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Currency = 'AZN' | 'USD' | 'EUR';

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  AZN: '₼',
  USD: '$',
  EUR: '€',
};

export const CURRENCY_RATES: Record<Currency, number> = {
  AZN: 1,
  USD: 0.59, // 1 AZN = 0.59 USD
  EUR: 0.54, // 1 AZN = 0.54 EUR
};

export type RoomCategory = 'all' | 'deluxe' | 'suite' | 'villa' | 'penthouse';

export interface Room {
  id: string;
  name: string;
  description: string;
  category: Exclude<RoomCategory, 'all'>;
  size: number; // in sq meters
  pricePerNight: number; // in AZN
  maxOccupancy: number; // max guest count
  bedType: string;
  images: string[];
  amenities: {
    icon: string;
    label: string;
  }[];
  rating: number;
  reviewsCount: number;
  availability: boolean;
  viewType: string; // e.g., "Dəniz mənzərəsi", "Dağ mənzərəsi"
}

export interface ExtraService {
  id: string;
  name: string;
  description: string;
  price: number; // in AZN
  type: 'once' | 'daily' | 'per_person';
  icon: string;
}

export interface BookingDetails {
  roomId: string;
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  extraServices: string[]; // List of service IDs selected
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  specialRequests: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  roomCategory?: string;
  avatarSeed: string;
}
