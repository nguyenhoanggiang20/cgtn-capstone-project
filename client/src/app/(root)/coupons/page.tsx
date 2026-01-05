import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { FaTag } from "react-icons/fa";
import CouponsClient from "./CouponsClient";
import { getAllActiveCoupons } from "@/services/couponApi";

export default async function CouponsPage() {
  const coupons = await getAllActiveCoupons().catch(() => []);

  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: "Mã giảm giá",
      icon: <FaTag className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Mã Giảm Giá Hôm Nay
          </h1>
          <p className="text-gray-600">
            Khám phá tất cả các mã giảm giá đang có hiệu lực
          </p>
        </div>

        {/* Coupons Content */}
        <CouponsClient initialCoupons={coupons} />
      </div>
    </div>
  );
}

