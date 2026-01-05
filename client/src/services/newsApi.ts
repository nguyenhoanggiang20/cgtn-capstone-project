import { api } from "@/lib/api";
import { News } from "@/types/news";
import { NewsResponse, SingleNewsResponse } from "@/types/api-response";

/**
 * Get all news
 */
export const getAllNews = async (
  category?: 'general' | 'tech',
  page: number = 1,
  limit: number = 10
): Promise<{ news: News[]; total: number; page: number; limit: number }> => {
  try {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    params.append('page', page.toString());
    params.append('limit', limit.toString());
    
    const result = await api.get<NewsResponse>(`/news?${params.toString()}`);
    return {
      news: result.news || [],
      total: result.total || 0,
      page: result.page || 1,
      limit: result.limit || 10,
    };
  } catch (error) {
    console.error("Get all news error:", error);
    return { news: [], total: 0, page: 1, limit: 10 };
  }
};

/**
 * Get news by ID
 */
export const getNewsById = async (newsId: string): Promise<News | null> => {
  try {
    const result = await api.get<SingleNewsResponse>(`/news/${newsId}`);
    return result.news || null;
  } catch (error) {
    console.error("Get news by ID error:", error);
    return null;
  }
};

