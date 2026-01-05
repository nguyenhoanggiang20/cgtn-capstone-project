import Link from "next/link";
import { FaHome } from "react-icons/fa";

export default function CategoryNotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Danh mục không tồn tại
        </h2>
        <p className="text-gray-600 mb-6">
          Danh mục bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
        >
          <FaHome className="w-4 h-4" />
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}

