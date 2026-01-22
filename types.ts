export interface ServiceItem {
  id: number;
  title: string;
  description: string;
  price?: string;
}

export interface GalleryImage {
  id: number;
  url: string;
  alt: string;
  caption: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
}
