import axiosConfig from './axios-config';

export interface News {
  _id: string;
  title: string;
  content: string;
  excerpt?: string;
  image?: {
    url?: string;
    public_id?: string;
  };
  category: 'general' | 'tech';
  author?: string;
  status: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface NewsResponse {
  success: boolean;
  status: number;
  news: News[];
  total?: number;
  page?: number;
  limit?: number;
}

export interface SingleNewsResponse {
  success: boolean;
  status: number;
  news: News;
}

/**
 * Get all news
 */
export const getAllNews = async (page?: number, limit?: number, category?: string): Promise<NewsResponse> => {
  try {
    let url = `/news?page=${page || 1}&limit=${limit || 10}`;
    if (category) {
      url += `&category=${category}`;
    }
    const result = await axiosConfig.get<NewsResponse>(url);
    return result as unknown as NewsResponse;
  } catch (error) {
    console.error('Get all news error:', error);
    throw error;
  }
};

/**
 * Get news by ID
 */
export const getNewsById = async (newsId: string): Promise<SingleNewsResponse> => {
  try {
    const result = await axiosConfig.get<SingleNewsResponse>(`/news/${newsId}`);
    return result as unknown as SingleNewsResponse;
  } catch (error) {
    console.error('Get news by ID error:', error);
    throw error;
  }
};

/**
 * Create news
 */
export const createNews = async (newsData: Partial<News>): Promise<SingleNewsResponse> => {
  try {
    const result = await axiosConfig.post<SingleNewsResponse>('/news', newsData);
    return result as unknown as SingleNewsResponse;
  } catch (error) {
    console.error('Create news error:', error);
    throw error;
  }
};

/**
 * Update news
 */
export const updateNews = async (newsId: string, newsData: Partial<News>): Promise<SingleNewsResponse> => {
  try {
    const result = await axiosConfig.put<SingleNewsResponse>(`/news/${newsId}`, newsData);
    return result as unknown as SingleNewsResponse;
  } catch (error) {
    console.error('Update news error:', error);
    throw error;
  }
};

/**
 * Delete news
 */
export const deleteNews = async (newsId: string): Promise<{ success: boolean; message: string }> => {
  try {
    const result = await axiosConfig.delete<{ success: boolean; message: string }>(`/news/${newsId}`);
    return result as unknown as { success: boolean; message: string };
  } catch (error) {
    console.error('Delete news error:', error);
    throw error;
  }
};

