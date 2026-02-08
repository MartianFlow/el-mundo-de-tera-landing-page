export interface ArtistInfo {
  name: string;
  brand: string;
  tagline: string;
  bio: string;
  instagram: string;
  email: string;
  shopUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
}

export interface PhaseCaption {
  phaseId: string;
  title: string;
  description: string;
}
