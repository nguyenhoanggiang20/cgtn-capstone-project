import { api } from "@/lib/api";
import { Coupon, ValidateCouponResponse } from "@/types/coupon";
import { CouponsResponse } from "@/types/api-response";

/**
 * Validate coupon code
 */
export const validateCouponCode = async (
  code: string
): Promise<ValidateCouponResponse> => {
  try {
    const result = await api.get<CouponsResponse & { discount?: number }>(
      `/coupon/check-udc?code=${encodeURIComponent(code)}`
    );
    
    return {
      valid: result.success || false,
      discount: result.discount,
      message: result.message || "Invalid coupon code",
    };
  } catch (error) {
    console.error("Validate coupon code error:", error);
    return {
      valid: false,
      message: error instanceof Error ? error.message : "Failed to validate coupon code",
    };
  }
};

/**
 * Get active coupons for today (public endpoint, limit 4)
 */
export const getActiveCoupons = async (): Promise<Coupon[]> => {
  try {
    const result = await api.get<CouponsResponse>("/coupon/active");
    return result.coupons || [];
  } catch (error) {
    console.error("Get active coupons error:", error);
    return [];
  }
};

/**
 * Get all active coupons for today (public endpoint, no limit)
 */
export const getAllActiveCoupons = async (): Promise<Coupon[]> => {
  try {
    const result = await api.get<CouponsResponse>("/coupon/all");
    return result.coupons || [];
  } catch (error) {
    console.error("Get all active coupons error:", error);
    return [];
  }
};

