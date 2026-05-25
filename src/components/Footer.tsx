export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold text-white mb-4">MarketThai</h3>
            <p className="text-sm">
              แพลตฟอร์มซื้อขายสินค้าออนไลน์ที่ใหญ่ที่สุดในประเทศไทย
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">หมวดหมู่</h4>
            <ul className="space-y-2 text-sm">
              <li>อิเล็กทรอนิกส์</li>
              <li>แฟชั่น</li>
              <li>บ้านและสวน</li>
              <li>กีฬา</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">ช่วยเหลือ</h4>
            <ul className="space-y-2 text-sm">
              <li>วิธีการสั่งซื้อ</li>
              <li>วิธีการชำระเงิน</li>
              <li>นโยบายคืนสินค้า</li>
              <li>ติดต่อเรา</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">ติดตามเรา</h4>
            <ul className="space-y-2 text-sm">
              <li>Facebook</li>
              <li>Instagram</li>
              <li>Line</li>
              <li>Twitter</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2025 MarketThai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
