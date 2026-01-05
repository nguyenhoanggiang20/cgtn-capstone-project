import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";

export default function InstallmentPage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: "Hỗ Trợ Trả Góp Lãi Suất 0%",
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
            Hỗ Trợ Trả Góp Lãi Suất 0%
          </h1>
          <p className="text-gray-600">
            Mua sắm ngay, trả góp dễ dàng với lãi suất 0% tại GearViet
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          {/* Giới Thiệu */}
          <section className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Mua Ngay - Trả Góp 0% Lãi Suất
            </h2>
            <p className="text-gray-700 text-lg mb-4">
              GearViet hợp tác với các ngân hàng và công ty tài chính uy tín để mang đến cho khách hàng 
              chương trình trả góp với <strong className="text-green-600">lãi suất 0%</strong> cho các sản phẩm công nghệ.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">0%</div>
                <p className="text-gray-700 font-medium">Lãi Suất</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">3-12</div>
                <p className="text-gray-700 font-medium">Tháng Trả Góp</p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">Dễ</div>
                <p className="text-gray-700 font-medium">Duyệt Hồ Sơ</p>
              </div>
            </div>
          </section>

          {/* Điều Kiện */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              1. Điều Kiện Tham Gia
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="text-xl font-semibold mb-2">1.1. Điều kiện về đơn hàng</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Giá trị đơn hàng từ <strong>2,000,000đ</strong> trở lên</li>
                  <li>Áp dụng cho tất cả sản phẩm có sẵn tại cửa hàng</li>
                  <li>Không áp dụng cho các sản phẩm đang khuyến mãi đặc biệt</li>
                  <li>Mỗi khách hàng được áp dụng tối đa 1 đơn hàng trả góp/tháng</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">1.2. Điều kiện về khách hàng</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Công dân Việt Nam từ 18 tuổi trở lên</li>
                  <li>Có CMND/CCCD còn hiệu lực</li>
                  <li>Có thu nhập ổn định (từ 5,000,000đ/tháng trở lên)</li>
                  <li>Có thẻ tín dụng hoặc đủ điều kiện mở thẻ tín dụng</li>
                  <li>Lịch sử tín dụng tốt, không nợ xấu</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Đối Tác Tài Chính */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              2. Đối Tác Tài Chính
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Ngân Hàng</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">🏦</div>
                    <div>
                      <p className="font-medium">Vietcombank</p>
                      <p className="text-sm text-gray-600">Thẻ tín dụng VCB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">🏦</div>
                    <div>
                      <p className="font-medium">Techcombank</p>
                      <p className="text-sm text-gray-600">Thẻ tín dụng TCB</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">🏦</div>
                    <div>
                      <p className="font-medium">VPBank</p>
                      <p className="text-sm text-gray-600">Thẻ tín dụng VPBank</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Công Ty Tài Chính</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">💳</div>
                    <div>
                      <p className="font-medium">Home Credit</p>
                      <p className="text-sm text-gray-600">Trả góp linh hoạt</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">💳</div>
                    <div>
                      <p className="font-medium">FE Credit</p>
                      <p className="text-sm text-gray-600">Duyệt nhanh</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">💳</div>
                    <div>
                      <p className="font-medium">HD Saison</p>
                      <p className="text-sm text-gray-600">Lãi suất 0%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Kỳ Hạn Trả Góp */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              3. Kỳ Hạn Trả Góp
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-green-50">
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Giá Trị Đơn Hàng</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Kỳ Hạn</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Lãi Suất</th>
                    <th className="border border-gray-300 px-4 py-3 text-left font-semibold">Phí Duyệt Hồ Sơ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3">2 - 5 triệu</td>
                    <td className="border border-gray-300 px-4 py-3">3, 6 tháng</td>
                    <td className="border border-gray-300 px-4 py-3 text-green-600 font-bold">0%</td>
                    <td className="border border-gray-300 px-4 py-3">150,000đ</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3">5 - 10 triệu</td>
                    <td className="border border-gray-300 px-4 py-3">3, 6, 9 tháng</td>
                    <td className="border border-gray-300 px-4 py-3 text-green-600 font-bold">0%</td>
                    <td className="border border-gray-300 px-4 py-3">200,000đ</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-3">Trên 10 triệu</td>
                    <td className="border border-gray-300 px-4 py-3">3, 6, 9, 12 tháng</td>
                    <td className="border border-gray-300 px-4 py-3 text-green-600 font-bold">0%</td>
                    <td className="border border-gray-300 px-4 py-3">Miễn phí</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Quy Trình Đăng Ký */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              4. Quy Trình Đăng Ký Trả Góp
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Chọn sản phẩm và phương thức trả góp</h3>
                  <p className="text-gray-700">Thêm sản phẩm vào giỏ hàng, chọn "Trả góp 0% lãi suất" tại trang thanh toán</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Điền thông tin và chọn đối tác tài chính</h3>
                  <p className="text-gray-700">Cung cấp thông tin cá nhân, chọn ngân hàng/công ty tài chính và kỳ hạn trả góp</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Xác thực và duyệt hồ sơ</h3>
                  <p className="text-gray-700">Đối tác tài chính sẽ liên hệ để xác thực thông tin (thường trong 1-2 giờ)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-500 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2">Nhận hàng và bắt đầu trả góp</h3>
                  <p className="text-gray-700">Sau khi được duyệt, đơn hàng sẽ được giao. Bạn bắt đầu trả góp theo kỳ hạn đã chọn</p>
                </div>
              </div>
            </div>
          </section>

          {/* Ví Dụ Tính Toán */}
          <section className="bg-blue-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Ví Dụ Tính Toán
            </h2>
            <div className="bg-white rounded-lg p-6 mb-4">
              <h3 className="text-lg font-semibold mb-4">Đơn hàng: 10,000,000đ - Trả góp 6 tháng</h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Giá trị đơn hàng:</span>
                  <span className="font-semibold">10,000,000đ</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí duyệt hồ sơ:</span>
                  <span className="font-semibold">Miễn phí</span>
                </div>
                <div className="flex justify-between">
                  <span>Lãi suất:</span>
                  <span className="font-semibold text-green-600">0%</span>
                </div>
                <div className="border-t border-gray-300 pt-2 mt-2">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Số tiền trả mỗi tháng:</span>
                    <span className="text-green-600">1,666,667đ/tháng</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-2">
                  * Tổng số tiền phải trả: 10,000,000đ (không có lãi suất)
                </p>
              </div>
            </div>
          </section>

          {/* Lưu Ý */}
          <section className="bg-yellow-50 rounded-lg p-6 border-l-4 border-yellow-400">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              ⚠️ Lưu Ý Quan Trọng
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Chương trình trả góp 0% lãi suất chỉ áp dụng khi đơn hàng được duyệt thành công</li>
              <li>Thời gian duyệt hồ sơ: 1-2 giờ làm việc (có thể lâu hơn vào cuối tuần)</li>
              <li>Nếu hồ sơ không được duyệt, bạn có thể thanh toán bằng phương thức khác</li>
              <li>Phí duyệt hồ sơ sẽ được cộng vào tổng đơn hàng (trừ đơn trên 10 triệu)</li>
              <li>Bạn có trách nhiệm thanh toán đúng hạn theo kỳ hạn đã chọn</li>
              <li>Liên hệ hotline: <strong>028.9999.8399</strong> để được tư vấn chi tiết</li>
            </ul>
          </section>

          {/* Liên Hệ */}
          <section className="bg-green-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Liên Hệ Tư Vấn
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <div>
                <h3 className="font-semibold mb-2">Hotline Tư Vấn Trả Góp:</h3>
                <p className="text-lg text-green-600 font-bold">028.9999.8399</p>
                <p className="text-sm text-gray-600">(9h-20h hàng ngày)</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Email:</h3>
                <p className="text-green-600">info@cgtn.com</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

