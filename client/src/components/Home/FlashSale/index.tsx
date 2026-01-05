import Link from "next/link";
import React from "react";
import CountdownTimer from "./CountdownTimer";
import Marquee from "./Marquee";

export interface FlashSaleItem {
  name: string;
  href: string;
}

export interface FlashSaleData {
  title: string;
  products: FlashSaleItem[];
  endTime: string;
}

interface FlashSaleProps {
  flashSaleData?: FlashSaleData | null;
}

const FlashSale: React.FC<FlashSaleProps> = ({ flashSaleData }) => {
  // Default data if no data is provided
  const defaultData: FlashSaleData = {
    title: "SẢN PHẨM KHUYẾN MÃI",
    products: [],
    endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days from now
  };

  const data = flashSaleData || defaultData;
  const endTime = data.endTime ? new Date(data.endTime) : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  // Don't render if no products
  if (!data.products || data.products.length === 0) {
    return null;
  }

  return (
    <div className="w-full py-8">
      <div className="container mx-auto px-4">
        {/* Flash Sale Header */}
        <h3 className="border-l-4 pl-1 text-xl uppercase font-bold">
          Khuyến mãi dành cho bạn
        </h3>

        <div className="bg-black text-white rounded-lg p-6 mt-12 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                HOT
              </span>
              <h2 className="text-xl font-bold">{data.title}</h2>
              <Marquee items={data.products} />
            </div>

            {/* Countdown Timer */}
            <CountdownTimer endTime={endTime} />
          </div>

          {/* View All Button */}
          <div className="flex justify-center mt-4">
            <Link
              href="/danh-muc"
              className="bg-white text-black px-12 py-3 text-sm rounded hover:bg-gray-100 transition-colors duration-300"
            >
              Xem tất cả »
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashSale;
