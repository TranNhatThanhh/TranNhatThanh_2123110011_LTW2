import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Shield, Truck, RotateCcw, Lock } from "lucide-react";
import "./PolicyPage.css";

const policies = {
  "doi-tra": {
    title: "Chính Sách Đổi Trả",
    icon: <RotateCcw size={28} />,
    content: `
      <h3>1. Điều kiện đổi trả</h3>
      <p>Điện Lạnh Tiến Lộc hỗ trợ đổi trả sản phẩm trong vòng <strong>7 ngày</strong> kể từ khi nhận hàng với các điều kiện sau:</p>
      <ul>
        <li>Sản phẩm bị lỗi kỹ thuật do nhà sản xuất.</li>
        <li>Sản phẩm giao không đúng chủng loại, mẫu mã hoặc số lượng theo đơn hàng.</li>
        <li>Sản phẩm còn nguyên tem, phụ kiện và phiếu bảo hành (nếu có).</li>
      </ul>

      <h3>2. Trường hợp không áp dụng đổi trả</h3>
      <ul>
        <li>Sản phẩm bị hư hỏng do người sử dụng.</li>
        <li>Sản phẩm đã qua sửa chữa hoặc không còn nguyên trạng.</li>
        <li>Yêu cầu đổi trả sau 7 ngày kể từ ngày nhận hàng.</li>
      </ul>

      <h3>3. Quy trình đổi trả</h3>
      <ol>
        <li>Liên hệ hotline <strong>0123 456 789</strong> hoặc email <strong>contact@tienloc.com</strong>.</li>
        <li>Cung cấp mã đơn hàng và hình ảnh sản phẩm lỗi.</li>
        <li>Điện Lạnh Tiến Lộc xác nhận và hướng dẫn đổi trả.</li>
        <li>Đổi sản phẩm hoặc hoàn tiền trong vòng 3 - 5 ngày làm việc.</li>
      </ol>
    `,
  },

  "giao-hang": {
    title: "Chính Sách Giao Hàng",
    icon: <Truck size={28} />,
    content: `
      <h3>1. Phạm vi giao hàng</h3>
      <p>Điện Lạnh Tiến Lộc hỗ trợ giao hàng trên <strong>toàn quốc</strong> thông qua các đơn vị vận chuyển uy tín.</p>

      <h3>2. Thời gian giao hàng</h3>
      <ul>
        <li><strong>TP. Hồ Chí Minh:</strong> 1 - 2 ngày.</li>
        <li><strong>Các tỉnh miền Nam:</strong> 2 - 4 ngày.</li>
        <li><strong>Các tỉnh miền Trung và miền Bắc:</strong> 3 - 7 ngày.</li>
      </ul>

      <h3>3. Phí giao hàng</h3>
      <ul>
        <li>Miễn phí giao hàng cho các đơn hàng theo chương trình khuyến mãi.</li>
        <li>Chi phí vận chuyển sẽ được thông báo trước khi xác nhận đơn hàng.</li>
      </ul>

      <h3>4. Lưu ý</h3>
      <p>Đối với các sản phẩm điện lạnh như máy lạnh, tủ lạnh, máy giặt hoặc tủ đông, nhân viên sẽ liên hệ trước để sắp xếp thời gian giao và lắp đặt phù hợp.</p>
    `,
  },

  "dieu-khoan": {
    title: "Điều Khoản Sử Dụng",
    icon: <Shield size={28} />,
    content: `
      <h3>1. Giới thiệu</h3>
      <p>Chào mừng bạn đến với website Điện Lạnh Tiến Lộc. Khi sử dụng website và các dịch vụ của chúng tôi, bạn đồng ý tuân thủ các điều khoản dưới đây.</p>

      <h3>2. Tài khoản người dùng</h3>
      <ul>
        <li>Khách hàng chịu trách nhiệm bảo mật thông tin tài khoản.</li>
        <li>Không chia sẻ tài khoản hoặc mật khẩu cho người khác.</li>
        <li>Điện Lạnh Tiến Lộc có quyền khóa tài khoản nếu phát hiện hành vi vi phạm.</li>
      </ul>

      <h3>3. Đặt hàng và thanh toán</h3>
      <ul>
        <li>Giá sản phẩm có thể thay đổi tùy theo từng thời điểm.</li>
        <li>Đơn hàng được xác nhận sau khi nhân viên liên hệ với khách hàng.</li>
        <li>Chúng tôi có quyền từ chối đơn hàng nếu sản phẩm hết hàng hoặc thông tin không chính xác.</li>
      </ul>

      <h3>4. Quyền sở hữu trí tuệ</h3>
      <p>Toàn bộ nội dung, hình ảnh, logo và tài liệu trên website thuộc quyền sở hữu của Điện Lạnh Tiến Lộc và được pháp luật bảo vệ.</p>
    `,
  },

  "bao-mat": {
    title: "Bảo Mật Thông Tin",
    icon: <Lock size={28} />,
    content: `
      <h3>1. Thu thập thông tin</h3>
      <p>Điện Lạnh Tiến Lộc thu thập các thông tin cần thiết khi khách hàng đăng ký tài khoản hoặc đặt hàng, bao gồm:</p>
      <ul>
        <li>Họ và tên.</li>
        <li>Email và số điện thoại.</li>
        <li>Địa chỉ giao hàng.</li>
        <li>Lịch sử mua hàng.</li>
      </ul>

      <h3>2. Mục đích sử dụng thông tin</h3>
      <ul>
        <li>Xử lý và giao đơn hàng.</li>
        <li>Hỗ trợ bảo hành và chăm sóc khách hàng.</li>
        <li>Thông báo các chương trình ưu đãi khi khách hàng đồng ý.</li>
      </ul>

      <h3>3. Cam kết bảo mật</h3>
      <ul>
        <li>Không chia sẻ thông tin khách hàng cho bên thứ ba nếu không được phép.</li>
        <li>Bảo mật dữ liệu bằng các biện pháp kỹ thuật phù hợp.</li>
        <li>Lưu trữ thông tin theo quy định của pháp luật.</li>
      </ul>

      <h3>4. Quyền của khách hàng</h3>
      <p>Khách hàng có quyền yêu cầu xem, chỉnh sửa hoặc xóa thông tin cá nhân bằng cách liên hệ qua email <strong>contact@tienloc.com</strong> hoặc hotline <strong>0123 456 789</strong>.</p>
    `,
  },
};

const PolicyPage = () => {
  const { type } = useParams();
  const policy = policies[type];

  if (!policy) {
    return (
      <div className="policy-page">
        <div className="container">
          <div className="policy-not-found">
            <h2>Không tìm thấy trang chính sách</h2>
            <Link
              to="/"
              className="btn-primary"
              style={{
                marginTop: "1rem",
                display: "inline-block",
                padding: "10px 24px",
                borderRadius: "8px",
                background: "var(--primary)",
                color: "white",
                textDecoration: "none",
              }}
            >
              Quay về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="policy-page">
      <div className="container">
        <div className="policy-header">
          <Link to="/" className="back-link">
            <ArrowLeft size={18} /> Trang chủ
          </Link>

          <div className="policy-title-row">
            <span className="policy-icon">{policy.icon}</span>
            <h1>{policy.title}</h1>
          </div>

          <p className="policy-updated">
            Cập nhật lần cuối: {new Date().toLocaleDateString("vi-VN")}
          </p>
        </div>

        <div
          className="policy-content"
          dangerouslySetInnerHTML={{ __html: policy.content }}
        />
      </div>
    </div>
  );
};

export default PolicyPage;
