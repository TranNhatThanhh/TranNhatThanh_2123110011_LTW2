import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import {
  LogIn,
  User,
  Lock,
  CheckCircle,
  Truck,
  ShieldCheck,
  Star,
} from "lucide-react";
import "./Auth.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(username, password);
      navigate("/"); // Redirect to home on success
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError("Đăng nhập thất bại. Vui lòng kiểm tra lại!");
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
          <div className="auth-premium-card">
            <div className="auth-card-header">
              <h2>Chào mừng bạn đến với shop chúng tôi.</h2>
              <p>Vui lòng nhập thông tin để đăng nhập.</p>
            </div>

            {error && (
              <div className="premium-alert error">
                <CheckCircle size={18} /> {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="premium-form-group">
                <div className="premium-input-wrapper">
                  <User size={20} className="premium-input-icon" />
                  <input
                    type="text"
                    className="premium-input"
                    placeholder=" "
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                  <label className="premium-floating-label">
                    Tên đăng nhập
                  </label>
                </div>
              </div>

              <div className="premium-form-group">
                <div className="premium-input-wrapper">
                  <Lock size={20} className="premium-input-icon" />
                  <input
                    type="password"
                    className="premium-input"
                    placeholder=" "
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <label className="premium-floating-label">Mật khẩu</label>
                </div>
              </div>

              <div className="auth-premium-options">
                <label className="premium-checkbox">
                  <input type="checkbox" />
                  <span>Ghi nhớ đăng nhập</span>
                </label>
                <Link to="/forgot-password" className="premium-forgot-link">
                  Quên mật khẩu?
                </Link>
              </div>

              <button
                type="submit"
                className="btn-premium-submit"
                disabled={loading}
              >
                {loading ? "Đang xử lý..." : "Đăng Nhập"}
              </button>
            </form>

            <div className="premium-divider">
              <span>HOẶC</span>
            </div>

            <div className="auth-premium-footer">
              Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
