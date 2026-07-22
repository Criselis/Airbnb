export interface Host {
  id: string;
  name: string;
  avatar: string;
  experience: string;
}

export interface Amenity {
  icon: string;
  label: string;
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  rating: number;
  images: string[];
  location: string;
  host: Host;
  amenities: Amenity[];
  description: string;
  maxGuests: number;
  category: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string; // name of the SVG icon
}

export interface AmenityIcon {
  icon: string; // name of the SVG icon
  label: string;
}

export type SortOption = "default" | "price-asc" | "price-desc";