import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-top">
        {/* Column 1: About */}
        <div className="footer-column">
          <h3>Về Điện Lạnh Tiến Lộc</h3>
          <p>
            Điện Lạnh Tiến Lộc chuyên cung cấp các sản phẩm điện lạnh chính hãng
            như máy lạnh, tủ lạnh, máy giặt, tủ đông và các thiết bị điện gia
            dụng. Chúng tôi luôn cam kết mang đến sản phẩm chất lượng, giá cả
            hợp lý và dịch vụ chăm sóc khách hàng tận tâm.
          </p>
          <div className="footer-socials">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              FB
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              IG
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
            >
              TW
            </a>
          </div>
        </div>

        {/* Column 2: Links */}
        <div className="footer-column">
          <h3>Chính Sách</h3>
          <ul>
            <li>
              <Link to="/about">Giới thiệu cửa hàng</Link>
            </li>
            <li>
              <Link to="/policy/doi-tra">Chính sách đổi trả</Link>
            </li>
            <li>
              <Link to="/policy/giao-hang">Chính sách giao hàng</Link>
            </li>
            <li>
              <Link to="/policy/dieu-khoan">Điều khoản sử dụng</Link>
            </li>
            <li>
              <Link to="/policy/bao-mat">Bảo mật thông tin</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-column">
          <h3>Liên Hệ</h3>
          <ul className="footer-contact">
            <li>
              <MapPin size={18} />
              <span>123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh</span>
            </li>
            <li>
              <Phone size={18} />
              <span>0374756593 (Hotline)</span>
            </li>
            <li>
              <Mail size={18} />
              <span>contact@tienloc.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Điện Lạnh Tiến Lộc. Chuyên cung cấp
          các sản phẩm điện lạnh chính hãng.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
