import axiosConfig from './axios-config';

export interface Sample {
  _id: string;
  name: string;
  data: any;
  createdAt?: string;
  updatedAt?: string;
}

export interface SampleResponse {
  success: boolean;
  status: number;
  sample: Sample | null;
  message?: string;
}

export interface SamplesResponse {
  success: boolean;
  status: number;
  samples: Sample[];
}

/**
 * Get sample by name
 */
export const getSampleByName = async (name: string): Promise<Sample | null> => {
  try {
    const result = await axiosConfig.get<SampleResponse>(`/sample/${name}`);
    // axiosConfig interceptor returns response.data directly
    return (result as unknown as SampleResponse).sample || null;
  } catch (error) {
    console.error('Get sample by name error:', error);
    return null;
  }
};

/**
 * Get all samples
 */
export const getAllSamples = async (): Promise<Sample[]> => {
  try {
    const result = await axiosConfig.get<SamplesResponse>('/sample');
    // axiosConfig interceptor returns response.data directly
    return (result as unknown as SamplesResponse).samples || [];
  } catch (error) {
    console.error('Get all samples error:', error);
    return [];
  }
};

/**
 * Create or update sample
 */
export const createOrUpdateSample = async (name: string, data: any): Promise<Sample | null> => {
  try {
    const result = await axiosConfig.post<SampleResponse>('/sample', { name, data });
    // axiosConfig interceptor returns response.data directly
    return (result as unknown as SampleResponse).sample || null;
  } catch (error) {
    console.error('Create or update sample error:', error);
    throw error;
  }
};

