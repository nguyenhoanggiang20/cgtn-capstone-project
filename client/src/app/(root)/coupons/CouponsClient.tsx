"use client";

import React, { useState } from "react";
import { useSnackbar } from "notistack";
import { Coupon } from "@/types/coupon";
import { FaCopy, FaCheck } from "react-icons/fa";

interface CouponsClientProps {
  initialCoupons: Coupon[];
}

const CouponsClient: React.FC<CouponsClientProps> = ({ initialCoupons }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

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

  if (!initialCoupons || initialCoupons.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12 text-center">
        <div className="text-gray-400 text-6xl mb-4">🎫</div>
        <h3 className="text-xl font-semibold text-gray-700 mb-2">
          Hiện tại không có mã giảm giá nào
        </h3>
        <p className="text-gray-500">
          Vui lòng quay lại sau để xem các mã giảm giá mới
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {initialCoupons.map((coupon) => (
        <div
          key={coupon._id}
          className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-lg p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
          onClick={() => handleCopy(coupon.code)}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="bg-red-500 text-white px-3 py-1 rounded text-xs font-bold uppercase">
                Hot
              </span>
              <span className="text-xs text-gray-500">
                {coupon.available > 0 ? `Còn ${coupon.available} lượt` : "Đã hết"}
              </span>
            </div>
            {copiedCode === coupon.code ? (
              <FaCheck className="text-green-500 text-xl" />
            ) : (
              <FaCopy className="text-gray-400 text-xl group-hover:text-red-500 transition-colors" />
            )}
          </div>

          {/* Coupon Code */}
          <div className="mb-3">
            <div className="text-sm text-gray-600 mb-2">Mã giảm giá:</div>
            <div className="text-3xl font-bold text-red-600 uppercase tracking-wider">
              {coupon.code}
            </div>
          </div>

          {/* Description */}
          <div className="text-base text-gray-700 mb-4">
            Giảm <span className="font-bold text-red-600">{coupon.discount}%</span> cho mọi sản phẩm
          </div>

          {/* Validity Period */}
          {coupon.endDate && (
            <div className="text-xs text-gray-500 mb-3">
              Có hiệu lực đến: {new Date(coupon.endDate).toLocaleDateString("vi-VN")}
            </div>
          )}

          {/* Click hint */}
          <div className="text-xs text-gray-500 italic text-center pt-3 border-t border-red-200">
            Click để copy mã
          </div>
        </div>
      ))}
    </div>
  );
};

export default CouponsClient;

