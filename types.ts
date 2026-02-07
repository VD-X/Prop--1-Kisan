export type UserRole = 'farmer' | 'buyer' | 'transporter' | 'admin' | null;

export interface FarmerProfile {
  fullName: string;
  village: string;
  district: string;
  state: string;
  language: string;
  // Extended Profile
  pincode?: string;
  totalLandArea?: string;
  landUnit?: 'Acres' | 'Hectares';
  landType?: 'Owned' | 'Leased' | 'Mixed';
  irrigationSource?: 'Rain-fed' | 'Borewell' | 'Canal' | 'Drip';
  soilType?: string;
  currentCrops?: string[];
  seasonalCrops?: {
    kharif?: string[];
    rabi?: string[];
    zaid?: string[];
  };
  farmingPractices?: string[]; // e.g. "Organic", "Natural"
  // Trust Stats
  rating?: number;
  totalSales?: number;
  memberSince?: string;
}

export interface BuyerProfile {
  fullName: string;
  businessName?: string;
  city: string;
  state: string;
  pincode?: string;
  language: string;
  // Business Info
  buyerType?: 'Wholesaler' | 'Retailer' | 'Exporter' | 'Processor' | 'Individual Trader';
  gstNumber?: string;
  yearsInBusiness?: number;
  // Procurement
  procurementRegions?: string[];
  preferredCrops?: string[];
  qualityPreference?: 'Standard' | 'Premium' | 'Organic';
  packagingPreference?: 'Loose' | 'Bags' | 'Boxes';
  // Capacity
  purchaseCapacity?: 'Small (≤ 1 ton)' | 'Medium (1–5 tons)' | 'Large (5+ tons)';
  purchaseFrequency?: 'Daily' | 'Weekly' | 'Seasonal';
  // Trust Stats
  rating?: number;
  completedDeals?: number;
  memberSince?: string;
}

export interface TransporterProfile {
  fullName: string;
  vehicleType: string; // 'Mini Truck' | 'Pickup' | 'Tractor' | 'Truck'
  maxCapacity: string; // kg
  vehicleNumber?: string;
  approvalStatus: 'pending' | 'approved' | 'rejected';

  // Personal
  language?: string;
  city?: string; // Base Location
  state?: string;

  // Routes & Area
  operatingRegions?: string[]; // Districts/States
  routeType?: 'Local' | 'Inter-district' | 'Inter-state';

  // Handling
  canHandlePerishables?: boolean;
  canHandleBulk?: boolean;
  isCoveredVehicle?: boolean;

  // Business Details
  businessName?: string;
  gstin?: string;
  pan?: string;

  // Bank Details
  bankDetails?: {
    accountNumber: string;
    ifsc: string;
    holderName: string;
    bankName: string;
  };

  // Documents
  documents?: {
    license?: { number: string; url?: string; status: 'verified' | 'pending' | 'rejected' };
    rc?: { number: string; url?: string; status: 'verified' | 'pending' | 'rejected' };
    insurance?: { number: string; url?: string; status: 'verified' | 'pending' | 'rejected' };
  };

  // Availability
  availability?: 'Full-time' | 'Part-time';
  preferredJobType?: 'Short distance' | 'Long haul';

  // Trust Stats
  rating?: number;
  totalDeliveries?: number;
  onTimeDeliveryRate?: number; // Percentage
  memberSince?: string;
}

export interface User {
  id: string;
  phone: string;
  email?: string;
  role: UserRole;
  status: 'active' | 'suspended';
  profile?: FarmerProfile | BuyerProfile | TransporterProfile;
  createdAt: string;
}

export type ListingStatus = 'active' | 'paused' | 'sold_out';

export interface CropListing {
  id: string;
  farmerId: string;
  farmerName: string;
  cropName: string;
  variety?: string;
  grade: 'A' | 'B' | 'C';
  quantity: number;
  availableQuantity: number;
  pricePerKg: number;
  description: string;
  imageUrls: string[];
  location: string;
  status: ListingStatus;
  harvestDate?: string;
  createdAt: string;
  storageType?: 'Ambient' | 'Cold Storage' | 'Hermetic Bag' | 'Open Sacks';
  certification?: string[];
  availableDate?: string;
  minOrderQuantity?: number;
  packagingDetails?: string;
  moistureContent?: number;
}

export interface Offer {
  id: string;
  listingId: string;
  cropName: string;
  buyerName: string;
  buyerBusiness?: string;
  buyerLocation: string;
  offeredPrice: number;
  quantityRequested: number;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export type OrderStatus = 'confirmed' | 'picked_up' | 'in_transit' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  listingId: string;
  cropName: string;
  quantity: number;
  totalAmount: number;
  status: OrderStatus;
  date: string;

  // Logistics
  farmerName: string;
  farmerLocation: string;
  buyerName: string;
  buyerLocation: string;
  transporterId?: string;
  distanceKm?: number; // Simulated
}

export interface Transaction {
  id: string;
  date: string;
  type: 'sale' | 'purchase' | 'delivery';
  itemName: string; // Crop Name or Route
  counterpartyName: string; // Buyer/Farmer Name
  amount: number; // Price or Earnings
  quantity?: number;
  status: 'completed' | 'cancelled' | 'disputed';
  rating?: number;
}

export interface Dispute {
  id: string;
  orderId: string;
  raisedBy: string; // User Name
  role: UserRole;
  issue: string;
  details?: string; // Detailed description of the issue
  amount?: number; // Dispute amount involved
  status: 'open' | 'resolved';
  createdAt: string;
}

export interface SystemConfig {
  offerExpiryHours: number;
  maxListingsPerFarmer: number;
  maxActiveJobsPerTransporter: number;
  platformFeePercent: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AiAnalysisResult {
  cropName: string;
  grade: 'A' | 'B' | 'C';
  estimatedPrice: number;
  qualityDescription: string;
  confidence: number;
}