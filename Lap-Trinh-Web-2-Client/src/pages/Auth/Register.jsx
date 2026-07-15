import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Lock,
  Mail,
  Phone,
  Users,
  CheckCircle,
  Truck,
  ShieldCheck,
  Star,
  MapPin,
} from "lucide-react";
import api from "../../services/api";
import "./Auth.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    password: "",
    confirmPassword: "",
    email: "",
    phone: "",
    address: "",
    gender: "Nam",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu nhập lại không khớp!");
      setLoading(false);
      return;
    }

    try {
      const response = await api.post("/auth/register", {
        name: formData.name,
        username: formData.username,
        password: formData.password,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        gender: formData.gender,
      });

      setSuccess(
        "Đăng ký thành công! Vui lòng kiểm tra email để lấy mã OTP...",
      );
      setTimeout(() => {
        navigate("/verify-account", { state: { email: formData.email } });
      }, 1500);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Đăng ký thất bại. Vui lòng kiểm tra lại thông tin!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-premium">
      <div className="auth-split-layout">
        {/* RIGHT SIDE: AUTH CARD */}
        <div className="auth-form-section">
          <div
            className="auth-premium-card"
            style={{ maxWidth: "600px", padding: "2.5rem" }}
          >
            <div className="auth-card-header" style={{ marginBottom: "2rem" }}>
              <h2>Tạo Tài Khoản</h2>
            </div>

            {error && (
              <div className="premium-alert error">
                <CheckCircle size={18} /> {error}
              </div>
            )}

            {success && (
              <div className="premium-alert success">
                <CheckCircle size={18} /> {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="premium-form-row">
                <div className="premium-form-group">
                  <div className="premium-input-wrapper">
                    <User size={20} className="premium-input-icon" />
                    <input
                      type="text"
                      className="premium-input"
                      name="name"
                      placeholder=" "
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                    <label className="premium-floating-label">Họ và tên</label>
                  </div>
                </div>
                <div className="premium-form-group">
                  <div className="premium-input-wrapper">
                    <User size={20} className="premium-input-icon" />
                    <input
                      type="text"
                      className="premium-input"
                      name="username"
                      placeholder=" "
                      value={formData.username}
                      onChange={handleChange}
                      required
                    />
                    <label className="premium-floating-label">
                      Tên đăng nhập
                    </label>
                  </div>
                </div>
              </div>

              <div className="premium-form-group">
                <div className="premium-input-wrapper">
                  <Mail size={20} className="premium-input-icon" />
                  <input
                    type="email"
                    className="premium-input"
                    name="email"
                    placeholder=" "
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                  <label className="premium-floating-label">
                    Địa chỉ Email
                  </label>
                </div>
              </div>

              <div className="premium-form-row">
                <div className="premium-form-group">
                  <div className="premium-input-wrapper">
                    <Phone size={20} className="premium-input-icon" />
                    <input
                      type="text"
                      className="premium-input"
                      name="phone"
                      placeholder=" "
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                    <label className="premium-floating-label">
                      Số điện thoại
                    </label>
                  </div>
                </div>
                <div className="premium-form-group">
                  <div className="premium-input-wrapper">
                    <Users size={20} className="premium-input-icon" />
                    <select
                      className="premium-input"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="Nam">Nam</option>
                      <option value="Nữ">Nữ</option>
                      <option value="Khác">Khác</option>
                    </select>
                    <label
                      className="premium-floating-label"
                      style={{
                        transform: "translateY(-22px) scale(0.75)",
                        color: "var(--auth-primary)",
                        fontWeight: 600,
                      }}
                    >
                      Giới tính
                    </label>
                  </div>
                </div>
              </div>

              <div className="premium-form-group">
                <div className="premium-input-wrapper">
                  <MapPin size={20} className="premium-input-icon" />
                  <input
                    type="text"
                    className="premium-input"
                    name="address"
                    placeholder=" "
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                  <label className="premium-floating-label">Địa chỉ</label>
                </div>
              </div>

              <div className="premium-form-row">
                <div className="premium-form-group">
                  <div className="premium-input-wrapper">
                    <Lock size={20} className="premium-input-icon" />
                    <input
                      type="password"
                      className="premium-input"
                      name="password"
                      placeholder=" "
                      value={formData.password}
                      onChange={handleChange}
                      required
                    />
                    <label className="premium-floating-label">Mật khẩu</label>
                  </div>
                </div>
                <div className="premium-form-group">
                  <div className="premium-input-wrapper">
                    <Lock size={20} className="premium-input-icon" />
                    <input
                      type="password"
                      className="premium-input"
                      name="confirmPassword"
                      placeholder=" "
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                    />
                    <label className="premium-floating-label">
                      Nhập lại mật khẩu
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="btn-premium-submit"
                disabled={loading}
                style={{ marginTop: "1.5rem" }}
              >
                {loading ? "Đang xử lý..." : "Đăng Ký Tài Khoản"}
              </button>
            </form>

            <div className="premium-divider">
              <span>HOẶC</span>
            </div>

            <div className="auth-premium-footer">
              Đã có tài khoản? <Link to="/login">Đăng nhập ngay</Link>
            </div>
            <div
              className="auth-premium-footer"
              style={{ marginTop: "1rem", fontSize: "0.8rem" }}
            >
              Bằng việc đăng ký, bạn đồng ý với <a href="#">Điều khoản</a> và{" "}
              <a href="#">Chính sách bảo mật</a> của chúng tôi.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
