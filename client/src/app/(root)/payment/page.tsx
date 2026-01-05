import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";

export default function PaymentPage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: "Hình Thức Thanh Toán",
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
            Hình Thức Thanh Toán
          </h1>
          <p className="text-gray-600">
            Các phương thức thanh toán an toàn và tiện lợi tại GearViet
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          {/* Thanh Toán Khi Nhận Hàng */}
          <section>
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-green-100 rounded-lg p-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  1. Thanh Toán Khi Nhận Hàng (COD)
                </h2>
                <p className="text-gray-700 mb-4">
                  Phương thức thanh toán phổ biến và tiện lợi nhất. Bạn chỉ cần thanh toán khi nhận được hàng.
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
                  <li>Thanh toán bằng tiền mặt khi nhận hàng</li>
                  <li>Kiểm tra sản phẩm trước khi thanh toán</li>
                  <li>Áp dụng cho tất cả đơn hàng trong nước</li>
                  <li>Phí vận chuyển được tính vào tổng đơn hàng</li>
                  <li>Không cần thẻ tín dụng hoặc tài khoản ngân hàng</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Chuyển Khoản Ngân Hàng */}
          <section>
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-100 rounded-lg p-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  2. Chuyển Khoản Ngân Hàng
                </h2>
                <p className="text-gray-700 mb-4">
                  Thanh toán nhanh chóng qua Internet Banking, Mobile Banking hoặc tại quầy ngân hàng.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 mb-4">
                  <h3 className="font-semibold mb-3 text-gray-900">Thông tin tài khoản:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                    <div>
                      <p className="font-medium">Ngân hàng: <span className="font-normal">Vietcombank</span></p>
                      <p className="font-medium">Số tài khoản: <span className="font-normal">0123456789</span></p>
                      <p className="font-medium">Chủ tài khoản: <span className="font-normal">CÔNG TY TNHH CGTN</span></p>
                    </div>
                    <div>
                      <p className="font-medium">Ngân hàng: <span className="font-normal">Techcombank</span></p>
                      <p className="font-medium">Số tài khoản: <span className="font-normal">9876543210</span></p>
                      <p className="font-medium">Chủ tài khoản: <span className="font-normal">CÔNG TY TNHH CGTN</span></p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    <strong>Lưu ý:</strong> Vui lòng ghi rõ mã đơn hàng trong nội dung chuyển khoản để chúng tôi xử lý nhanh chóng.
                  </p>
                </div>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
                  <li>Thanh toán nhanh, đơn hàng được xử lý ngay sau khi nhận được tiền</li>
                  <li>Miễn phí chuyển khoản (tùy theo ngân hàng)</li>
                  <li>Áp dụng cho tất cả các ngân hàng trong nước</li>
                  <li>Nhận được xác nhận thanh toán qua email/SMS</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Ví Điện Tử */}
          <section>
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-purple-100 rounded-lg p-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  3. Ví Điện Tử
                </h2>
                <p className="text-gray-700 mb-4">
                  Thanh toán nhanh chóng và an toàn qua các ví điện tử phổ biến.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">MoMo</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">ZaloPay</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">VNPay</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">ShopeePay</p>
                  </div>
                </div>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
                  <li>Thanh toán tức thì, không cần nhập thông tin thẻ</li>
                  <li>Bảo mật cao với xác thực OTP/SMS</li>
                  <li>Hỗ trợ nhiều ví điện tử phổ biến</li>
                  <li>Nhận được xác nhận thanh toán ngay lập tức</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Thẻ Tín Dụng/Ghi Nợ */}
          <section>
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-yellow-100 rounded-lg p-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  4. Thẻ Tín Dụng / Thẻ Ghi Nợ
                </h2>
                <p className="text-gray-700 mb-4">
                  Thanh toán an toàn qua cổng thanh toán quốc tế với thẻ Visa, Mastercard, JCB.
                </p>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">Visa</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">Mastercard</p>
                  </div>
                  <div className="border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl mb-2">💳</div>
                    <p className="font-medium text-sm">JCB</p>
                  </div>
                </div>
                <ul className="list-disc list-inside space-y-2 ml-4 text-gray-700">
                  <li>Thanh toán trực tuyến an toàn với mã OTP</li>
                  <li>Hỗ trợ thẻ quốc tế và thẻ nội địa</li>
                  <li>Bảo mật thông tin theo chuẩn PCI DSS</li>
                  <li>Xử lý thanh toán tự động, không cần xác nhận thủ công</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Lưu Ý */}
          <section className="bg-yellow-50 rounded-lg p-6 border-l-4 border-yellow-400">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              ⚠️ Lưu Ý Quan Trọng
            </h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Chúng tôi chỉ xác nhận đơn hàng sau khi đã nhận được thanh toán đầy đủ</li>
              <li>Vui lòng kiểm tra kỹ thông tin thanh toán trước khi xác nhận</li>
              <li>Mọi giao dịch đều được mã hóa và bảo mật</li>
              <li>Nếu có thắc mắc về thanh toán, vui lòng liên hệ hotline: <strong>028.9999.8399</strong></li>
              <li>Thời gian xử lý thanh toán: 1-2 giờ làm việc (trừ COD)</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}

