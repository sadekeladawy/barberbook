export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'barber' | 'admin';
  avatar?: string;
  phone?: string;
  loyaltyPoints: number;
  joinedAt: string;
}

export interface Service {
  id: string;
  name: string;
  duration: number; // in minutes
  price: number;
  category: 'haircut' | 'shave' | 'combo' | 'styling' | 'treatment';
  description: string;
}

export interface Review {
  id: string;
  customerName: string;
  avatar?: string;
  rating: number;
  text: string;
  date: string;
  barberId: string;
}

export interface WorkingDaySchedule {
  day: string; // "Monday", "Tuesday", etc.
  isWorking: boolean;
  start: string; // "09:00"
  end: string; // "19:00"
}

export interface Barber {
  id: string;
  name: string;
  title: string; // e.g. "Master Stylist", "Senior Barber"
  avatar: string;
  bio: string;
  rating: number;
  reviewsCount: number;
  location: string;
  coords: { lat: number; lng: number };
  services: Service[];
  gallery: string[];
  schedule: WorkingDaySchedule[];
  specialty: string[];
  isVerified: boolean;
}

export interface Appointment {
  id: string;
  barberId: string;
  barberName: string;
  barberAvatar: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  services: Service[];
  totalAmount: number;
  paymentMethod: 'stripe' | 'cash';
  paymentStatus: 'paid' | 'pending' | 'refunded';
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
  pointsEarned: number;
  promoCodeUsed?: string;
  discountApplied?: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  text: string;
  timestamp: string;
  isRead: boolean;
}

export interface PlatformStats {
  totalRevenue: number;
  totalBookings: number;
  activeBarbers: number;
  activeCustomers: number;
  revenueByMonth: { month: string; amount: number }[];
  bookingByServiceCategory: { category: string; count: number }[];
}
