import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function getNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  return Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)))
}

export const ROOM_TYPE_LABELS: Record<string, string> = {
  overwater_villa: 'Overwater Villa',
  beach_villa: 'Beach Villa',
  presidential_suite: 'Presidential Suite',
  garden_bungalow: 'Garden Bungalow',
}

export const AMENITY_CATEGORY_LABELS: Record<string, string> = {
  dining: 'Dining',
  spa: 'Spa & Wellness',
  activity: 'Activities',
  service: 'Services',
}

export const GALLERY_CATEGORY_LABELS: Record<string, string> = {
  rooms: 'Rooms & Villas',
  dining: 'Dining',
  spa: 'Spa & Wellness',
  beach: 'Beach & Ocean',
  aerial: 'Aerial Views',
  interior: 'Interior Design',
}

export const RESORT_NAME = 'Azure Haven Resort'
export const RESORT_TAGLINE = 'Where Paradise Meets Luxury'
