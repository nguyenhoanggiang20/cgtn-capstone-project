export interface NewsImage {
  url?: string;
  public_id?: string;
}

export interface News {
  _id: string;
  title: string;
  content: string;
  excerpt?: string;
  image?: NewsImage;
  category: 'general' | 'tech';
  author?: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

