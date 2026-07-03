/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type VehicleType = 'bike' | 'auto' | 'cab' | 'rental' | 'outstation' | 'parcel';

export interface VehicleDetails {
  id: VehicleType;
  name: string;
  tagline: string;
  description: string;
  startingPrice: string;
  baseFare: number;
  perKm: number;
  perMin: number;
  minimumFare: number;
  image: string;
  features: string[];
}

export interface BookingState {
  pickup: string;
  destination: string;
  vehicleType: VehicleType;
  date: string;
  time: string;
  passengers: number;
  promoCode: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  image: string;
  readTime: string;
}

export interface PricingPlan {
  id: VehicleType;
  name: string;
  subtitle: string;
  baseFare: string;
  perKm: string;
  perMin: string;
  minFare: string;
  bestFor: string;
  color: string;
}
