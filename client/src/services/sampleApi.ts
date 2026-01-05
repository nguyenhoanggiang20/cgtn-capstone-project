import { api } from "@/lib/api";
import { ApiResponse } from "@/types/api-response";

export interface Sample {
  _id: string;
  name: string;
  data: unknown;
  createdAt?: string;
  updatedAt?: string;
}

export interface FlashSaleData {
  title: string;
  products: Array<{ productId: string; name: string; href: string }>;
  endTime: string;
}

export interface SampleResponse extends ApiResponse {
  sample: Sample | null;
}

export interface SamplesResponse extends ApiResponse {
  samples: Sample[];
}

/**
 * Get sample by name
 */
export const getSampleByName = async (name: string): Promise<Sample | null> => {
  try {
    const result = await api.get<SampleResponse>(`/sample/${name}`);
    return result.sample || null;
  } catch (error) {
    console.error("Get sample by name error:", error);
    return null;
  }
};

