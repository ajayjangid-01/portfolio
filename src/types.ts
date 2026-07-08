export interface Review {
  id: string;
  name: string;
  handle: string;
  rating: number;
  text: string;
  createdAt: string;
  status: 'pending' | 'approved' | 'rejected';
  category: 'Indian' | 'International';
  avatar?: string;
  reply?: string;
  videoUrl?: string;
}

export interface Lead {
  id: string;
  name: string;
  handle: string;
  whatsapp: string;
  needs: string;
  createdAt: string;
  status: 'new' | 'contacted';
}

export interface ClientWork {
  id: string;
  clientName: string;
  handle: string;
  niche: string;
  videoUrl: string;
  thumbnailUrl: string;
  views: string;
  metrics: string;
  instagramReelUrl?: string;
}
