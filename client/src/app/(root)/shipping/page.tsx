import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";

export default function ShippingPage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: "Chính Sách Giao Hàng",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Chính Sách Giao Hàng
          </h1>
          <p className="text-gray-600">
            Thông tin về dịch vụ giao hàng nhanh chóng và tiện lợi tại GearViet
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          {/* Phạm Vi Giao Hàng */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              1. Phạm Vi Giao Hàng
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="text-xl font-semibold mb-2">1.1. Giao hàng nội thành</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>TP. Hồ Chí Minh: Giao hàng trong ngày (đặt trước 14h)</li>
                  <li>Hà Nội: Giao hàng trong 1-2 ngày</li>
                  <li>Đà Nẵng: Giao hàng trong 2-3 ngày</li>
                  <li>Phí vận chuyển: 20,000đ - 50,000đ tùy khu vực</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">1.2. Giao hàng toàn quốc</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Giao hàng đến tất cả 63 tỉnh thành trên cả nước</li>
                  <li>Thời gian: 2-5 ngày làm việc tùy khu vực</li>
                  <li>Hỗ trợ giao hàng tận nơi, không cần đến bưu cục</li>
                  <li>Phí vận chuyển: 30,000đ - 100,000đ tùy khoảng cách</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">1.3. Miễn phí vận chuyển</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Đơn hàng từ 500,000đ trở lên: Miễn phí vận chuyển toàn quốc</li>
                  <li>Đơn hàng từ 1,000,000đ: Miễn phí + Giao hàng nhanh 24h (nội thành)</li>
                  <li>Áp dụng cho tất cả hình thức thanh toán</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Thời Gian Giao Hàng */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              2. Thời Gian Giao Hàng
            </h2>
            <div className="space-y-4 text-gray-700">
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-blue-900">Giao hàng nhanh (Express)</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>TP. Hồ Chí Minh: Trong ngày (đặt trước 14h)</li>
                  <li>Hà Nội, Đà Nẵng: 1 ngày</li>
                  <li>Các tỉnh thành khác: 2-3 ngày</li>
                  <li>Phí: 50,000đ - 100,000đ (miễn phí cho đơn từ 1,000,000đ)</li>
                </ul>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-green-900">Giao hàng tiêu chuẩn (Standard)</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>TP. Hồ Chí Minh: 1-2 ngày</li>
                  <li>Hà Nội, Đà Nẵng: 2-3 ngày</li>
                  <li>Các tỉnh thành khác: 3-5 ngày</li>
                  <li>Phí: 20,000đ - 50,000đ (miễn phí cho đơn từ 500,000đ)</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Lưu ý về thời gian</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Thời gian giao hàng tính từ khi đơn hàng được xác nhận thanh toán</li>
                  <li>Không tính thứ 7, Chủ nhật và các ngày lễ</li>
                  <li>Đơn hàng đặt sau 14h sẽ được xử lý vào ngày làm việc tiếp theo</li>
                  <li>Thời gian có thể thay đổi do thời tiết, thiên tai, hoặc dịch bệnh</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Quy Trình Giao Hàng */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              3. Quy Trình Giao Hàng
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Đặt hàng thành công</h3>
                  <p className="text-gray-700">Bạn nhận được email/SMS xác nhận đơn hàng với mã đơn hàng</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Xác nhận thanh toán</h3>
                  <p className="text-gray-700">Chúng tôi xác nhận đã nhận được thanh toán và chuẩn bị đóng gói</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Đóng gói và vận chuyển</h3>
                  <p className="text-gray-700">Sản phẩm được đóng gói cẩn thận và giao cho đơn vị vận chuyển</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Đang vận chuyển</h3>
                  <p className="text-gray-700">Bạn nhận được thông báo mã vận đơn để theo dõi hành trình</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Giao hàng thành công</h3>
                  <p className="text-gray-700">Nhận hàng, kiểm tra và thanh toán (nếu COD). Hoàn tất đơn hàng!</p>
                </div>
              </div>
            </div>
          </section>

          {/* Đối Tác Vận Chuyển */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              4. Đối Tác Vận Chuyển
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🚚</div>
                <p className="font-medium">Viettel Post</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🚚</div>
                <p className="font-medium">Giao Hàng Nhanh</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🚚</div>
                <p className="font-medium">J&T Express</p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 text-center">
                <div className="text-2xl mb-2">🚚</div>
                <p className="font-medium">Grab Express</p>
              </div>
            </div>
          </section>

          {/* Lưu Ý */}
          <section className="bg-yellow-50 rounded-lg p-6 border-l-4 border-yellow-400">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              ⚠️ Lưu Ý Quan Trọng
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Vui lòng cung cấp địa chỉ chính xác và số điện thoại liên hệ</li>
              <li>Nhân viên giao hàng sẽ gọi điện trước khi đến (15-30 phút)</li>
              <li>Kiểm tra sản phẩm trước khi ký nhận (đặc biệt với COD)</li>
              <li>Nếu không có người nhận, đơn hàng sẽ được giao lại vào ngày hôm sau</li>
              <li>Đơn hàng không giao được sau 3 lần sẽ bị hủy và hoàn tiền</li>
              <li>Liên hệ hotline: <strong>028.9999.8399</strong> nếu cần thay đổi địa chỉ giao hàng</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

