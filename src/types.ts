export interface Product {
  id: string;
  name: string;
  arabicName: string;
  category: string;
  arabicCategory: string;
  description: string;
  specs: string[];
  image: string; // Will reference public/images/ or unsplash placeholders
}

export interface Feature {
  iconName: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  phone: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  telegram: string;
  facebook: string;
  email: string;
  address: string;
  workingHours: string;
}
