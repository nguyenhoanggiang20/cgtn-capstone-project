import Breadcrumb, { BreadcrumbItem } from "@/components/ui/Breadcrumb";

export default function WarrantyPage() {
  const breadcrumbItems: BreadcrumbItem[] = [
    {
      label: "Trang chủ",
      href: "/",
    },
    {
      label: "Chính Sách Bảo Hành - Đổi Trả",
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
            Chính Sách Bảo Hành - Đổi Trả
          </h1>
          <p className="text-gray-600">
            Thông tin chi tiết về chính sách bảo hành và đổi trả sản phẩm tại GearViet
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-8 space-y-8">
          {/* Bảo Hành Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              1. Chính Sách Bảo Hành
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="text-xl font-semibold mb-2">1.1. Thời gian bảo hành</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Tất cả sản phẩm được bảo hành chính hãng theo thời gian quy định của nhà sản xuất</li>
                  <li>Thời gian bảo hành được ghi rõ trên hóa đơn và phiếu bảo hành</li>
                  <li>Thông thường từ 12-36 tháng tùy theo từng sản phẩm</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">1.2. Điều kiện bảo hành</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Sản phẩm còn trong thời hạn bảo hành</li>
                  <li>Còn tem bảo hành, không bị rách, mờ, hoặc bị can thiệp</li>
                  <li>Có hóa đơn mua hàng hoặc phiếu bảo hành gốc</li>
                  <li>Sản phẩm bị lỗi do nhà sản xuất, không do người dùng gây ra</li>
                  <li>Không bị va đập, rơi vỡ, ngấm nước, hoặc sửa chữa bởi bên thứ ba</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">1.3. Quy trình bảo hành</h3>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Khách hàng liên hệ hotline: <strong>079.359.1111</strong> hoặc mang sản phẩm đến cửa hàng</li>
                  <li>Nhân viên kiểm tra sản phẩm và xác nhận điều kiện bảo hành</li>
                  <li>Tiến hành bảo hành tại trung tâm bảo hành chính hãng</li>
                  <li>Thời gian bảo hành: 7-15 ngày làm việc (tùy theo sản phẩm)</li>
                  <li>Thông báo và giao trả sản phẩm cho khách hàng</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">1.4. Các trường hợp không được bảo hành</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Sản phẩm hết thời hạn bảo hành</li>
                  <li>Mất tem bảo hành hoặc tem bị can thiệp</li>
                  <li>Hư hỏng do sử dụng sai cách, va đập, rơi vỡ</li>
                  <li>Ngấm nước, cháy nổ do sử dụng sai điện áp</li>
                  <li>Đã được sửa chữa bởi bên thứ ba không được ủy quyền</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Đổi Trả Section */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-green-500 pb-2">
              2. Chính Sách Đổi Trả
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="text-xl font-semibold mb-2">2.1. Điều kiện đổi trả</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Sản phẩm còn nguyên vẹn, chưa qua sử dụng</li>
                  <li>Còn đầy đủ hộp, phụ kiện, tem mác gốc</li>
                  <li>Có hóa đơn mua hàng hoặc chứng từ thanh toán</li>
                  <li>Trong vòng 7 ngày kể từ ngày mua hàng</li>
                  <li>Sản phẩm không nằm trong danh mục không được đổi trả</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">2.2. Quy trình đổi trả</h3>
                <ol className="list-decimal list-inside space-y-2 ml-4">
                  <li>Khách hàng liên hệ hotline: <strong>028.9999.8399</strong> hoặc đến cửa hàng</li>
                  <li>Nhân viên kiểm tra sản phẩm và điều kiện đổi trả</li>
                  <li>Xác nhận lý do đổi trả (lỗi sản phẩm, không đúng mô tả, v.v.)</li>
                  <li>Tiến hành đổi sản phẩm mới hoặc hoàn tiền</li>
                  <li>Thời gian xử lý: 1-3 ngày làm việc</li>
                </ol>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">2.3. Các trường hợp được đổi trả</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Sản phẩm bị lỗi kỹ thuật từ nhà sản xuất</li>
                  <li>Không đúng với mô tả trên website</li>
                  <li>Thiếu phụ kiện hoặc linh kiện đi kèm</li>
                  <li>Sản phẩm bị hư hỏng trong quá trình vận chuyển</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">2.4. Các trường hợp không được đổi trả</h3>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Quá 7 ngày kể từ ngày mua hàng</li>
                  <li>Sản phẩm đã qua sử dụng, có dấu hiệu hao mòn</li>
                  <li>Thiếu hộp, phụ kiện, hoặc tem mác gốc</li>
                  <li>Hư hỏng do người dùng gây ra</li>
                  <li>Sản phẩm đặc biệt: phần mềm, gift card, sản phẩm đã kích hoạt</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Liên Hệ Section */}
          <section className="bg-green-50 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Liên Hệ Hỗ Trợ
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
              <div>
                <h3 className="font-semibold mb-2">Hotline Bảo Hành:</h3>
                <p className="text-lg text-green-600 font-bold">079.359.1111</p>
                <p className="text-sm text-gray-600">(9h-20h hàng ngày)</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Hotline Mua Hàng:</h3>
                <p className="text-lg text-green-600 font-bold">028.9999.8399</p>
                <p className="text-sm text-gray-600">(9h-20h hàng ngày)</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Email:</h3>
                <p className="text-green-600">info@cgtn.com</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Địa chỉ:</h3>
                <p>69/68 Đặng Thùy Trâm, Phường Bình Lợi Trung, TP. Hồ Chí Minh</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

