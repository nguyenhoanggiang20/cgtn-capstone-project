"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSnackbar } from "notistack";
import { Coupon } from "@/types/coupon";
import { FaCopy, FaCheck } from "react-icons/fa";

interface TodayCouponsProps {
  coupons?: Coupon[];
}

const TodayCoupons: React.FC<TodayCouponsProps> = ({ coupons = [] }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Limit to maximum 4 coupons and don't render if no coupons
  const displayCoupons = coupons?.slice(0, 4) || [];
  if (displayCoupons.length === 0) {
    return null;
  }

  const handleCopy = async (code: string) => {
    try {
      // Use modern clipboard API
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
        setCopiedCode(code);
        enqueueSnackbar(`Đã copy mã ${code}!`, { variant: "success" });
        
        // Reset copied state after 2 seconds
        setTimeout(() => {
          setCopiedCode(null);
        }, 2000);
      } else {
        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = code;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand("copy");
          setCopiedCode(code);
          enqueueSnackbar(`Đã copy mã ${code}!`, { variant: "success" });
          setTimeout(() => {
            setCopiedCode(null);
          }, 2000);
        } catch (err) {
          enqueueSnackbar("Không thể copy mã. Vui lòng thử lại.", { variant: "error" });
        } finally {
          document.body.removeChild(textArea);
        }
      }
    } catch (error) {
      console.error("Copy failed:", error);
      enqueueSnackbar("Không thể copy mã. Vui lòng thử lại.", { variant: "error" });
    }
  };

  return (
    <div className="w-full py-8 bg-white mt-4 rounded-md">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <h3 className="border-l-4 border-red-500 pl-2 text-xl uppercase font-bold mb-6">
          Mã Giảm Giá Hôm Nay
        </h3>

        {/* Coupons Grid - 4 columns on one row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {displayCoupons.map((coupon) => (
            <div
              key={coupon._id}
              className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
              onClick={() => handleCopy(coupon.code)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="bg-red-500 text-white px-2 py-1 rounded text-xs font-bold uppercase">
                    Hot
                  </span>
                  <span className="text-xs text-gray-500">
                    {coupon.available > 0 ? `Còn ${coupon.available} lượt` : "Đã hết"}
                  </span>
                </div>
                {copiedCode === coupon.code ? (
                  <FaCheck className="text-green-500 text-lg" />
                ) : (
                  <FaCopy className="text-gray-400 text-lg group-hover:text-red-500 transition-colors" />
                )}
              </div>

              {/* Coupon Code */}
              <div className="mb-2">
                <div className="text-sm text-gray-600 mb-1">Mã giảm giá:</div>
                <div className="text-2xl font-bold text-red-600 uppercase tracking-wider">
                  {coupon.code}
                </div>
              </div>

              {/* Description */}
              <div className="text-sm text-gray-700">
                Giảm <span className="font-bold text-red-600">{coupon.discount}%</span> cho mọi sản phẩm
              </div>

              {/* Click hint */}
              <div className="mt-3 text-xs text-gray-500 italic">
                Click để copy mã
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        {coupons.length > 4 && (
          <div className="flex justify-center">
            <Link
              href="/coupons"
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-300"
            >
              Xem tất cả »
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodayCoupons;

