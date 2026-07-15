import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  User,
  LogOut,
  FileText,
  Search,
  Phone,
  Menu,
  X,
  Settings,
  Snowflake,
} from "lucide-react";
import { CartContext } from "../../context/CartContext";
import { AuthContext } from "../../context/AuthContext";
import CartDrawer from "../CartDrawer/CartDrawer";
import api from "../../services/api";
import "./Header.css";
import AnimatedHeart from "../AnimatedHeart/AnimatedHeart";

const Header = () => {
  const { cartItemCount } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState(120);
  const headerRef = React.useRef(null);
  const lastScrollY = React.useRef(0);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        api
          .get(
            `/products/search?keyword=${encodeURIComponent(searchQuery.trim())}&size=5`,
          )
          .then((res) => {
            setSearchSuggestions(res.data.content || []);
            setShowSuggestions(true);
          })
          .catch(console.error)
          .finally(() => setIsSearching(false));
      } else {
        setSearchSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (headerRef.current) {
      setHeaderHeight(headerRef.current.offsetHeight);
    }
    // Fetch categories
    api
      .get("/categories")
      .then((res) => setCategories(res.data))
      .catch(console.error);

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Update scrolled state (to trigger sticky UI)
      setIsScrolled(currentScrollY > 50);

      lastScrollY.current = currentScrollY;
    };

    const handleClickOutside = (e) => {
      if (!e.target.closest(".user-dropdown-container")) {
        setDropdownOpen(false);
      }
      if (!e.target.closest(".nav-categories")) {
        setCategoryMenuOpen(false);
      }
      if (!e.target.closest(".header-search-wrapper")) {
        setShowSuggestions(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("click", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
    setDropdownOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      navigate(`/product?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      {isScrolled && <div style={{ height: `${headerHeight}px` }} />}
      <header
        ref={headerRef}
        className={`header-wrapper ${isScrolled ? "scrolled" : ""}`}
      >
        {/* Topbar */}
        <div className="topbar">
          <div className="topbar-container">
            <div className="topbar-left">
              <span className="topbar-item">
                <Phone size={14} /> Hotline: 0374756593
              </span>
              <span className="topbar-item">Giao hàng miễn phí toàn quốc</span>
            </div>
            <div className="topbar-right">
              <Link to="/about" className="topbar-link">
                Giới thiệu
              </Link>
              <Link to="/contact" className="topbar-link">
                Liên hệ
              </Link>
              <Link to="/user/order" className="topbar-link">
                Theo dõi đơn hàng
              </Link>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="main-header">
          <div className="header-container">
            <Link to="/" className="logo">
              <Snowflake
                className="logo-icon"
                size={28}
                color="var(--primary)"
              />
              <span className="logo-text">Điện Lạnh Tiến Lộc</span>
            </Link>

            <div className="header-search-wrapper">
              <form className="header-search" onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder="Tìm kiếm máy lạnh, tủ lạnh, máy giặt..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                />
                <button type="submit" className="search-btn">
                  <Search size={20} />
                </button>
              </form>

              {showSuggestions && searchQuery.trim() !== "" && (
                <div className="search-suggestions-dropdown">
                  {isSearching ? (
                    <div className="search-suggestions-loading">
                      Đang tìm kiếm...
                    </div>
                  ) : searchSuggestions.length > 0 ? (
                    <div className="search-suggestions-list">
                      <div className="search-suggestions-header">
                        Sản phẩm gợi ý
                      </div>
                      {searchSuggestions.map((product) => (
                        <Link
                          to={`/product/${product.id}`}
                          key={product.id}
                          className="search-suggestion-item"
                          onClick={() => {
                            setShowSuggestions(false);
                            setSearchQuery("");
                          }}
                        >
                          <div className="suggestion-img">
                            <img
                              src={
                                product.image?.startsWith("http")
                                  ? product.image
                                  : `http://localhost:8080/uploads/${product.image}`
                              }
                              alt={product.name}
                            />
                          </div>
                          <div className="suggestion-info">
                            <h4 className="suggestion-name">{product.name}</h4>
                            <p className="suggestion-price">
                              {new Intl.NumberFormat("vi-VN", {
                                style: "currency",
                                currency: "VND",
                              }).format(
                                product.productSale?.pricesale || product.price,
                              )}
                            </p>
                          </div>
                        </Link>
                      ))}
                      <Link
                        to={`/product?search=${encodeURIComponent(searchQuery)}`}
                        className="search-suggestion-footer"
                        onClick={() => setShowSuggestions(false)}
                      >
                        Xem tất cả kết quả cho "{searchQuery}"
                      </Link>
                    </div>
                  ) : (
                    <div className="search-suggestions-empty">
                      Không tìm thấy sản phẩm nào phù hợp.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="header-actions">
              <Link
                to="/user/wishlist"
                className="icon-action-btn"
                title="Sản phẩm yêu thích"
              >
                <AnimatedHeart checked={true} width="22px" height="22px" />
              </Link>

              <button
                className="icon-action-btn"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag size={22} />
                {cartItemCount > 0 && (
                  <span className="action-badge">{cartItemCount}</span>
                )}
              </button>

              {user ? (
                <div className="user-dropdown-container">
                  <button
                    className="user-profile-btn"
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                  >
                    <div
                      className="user-avatar"
                      style={
                        user.avatar ? { overflow: "hidden", padding: 0 } : {}
                      }
                    >
                      {user.avatar ? (
                        <img
                          src={
                            user.avatar.startsWith("http")
                              ? user.avatar
                              : `http://localhost:8080/uploads/${user.avatar}`
                          }
                          alt="Avatar"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : user.name ? (
                        user.name.charAt(0).toUpperCase()
                      ) : (
                        "U"
                      )}
                    </div>
                    <span className="user-name-truncate">
                      {user.name || user.username}
                    </span>
                  </button>
                  {dropdownOpen && (
                    <div className="user-dropdown-menu show">
                      <Link
                        to="/user/profile"
                        className="dropdown-item"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User size={16} /> Hồ sơ cá nhân
                      </Link>
                      <Link
                        to="/user/order"
                        className="dropdown-item"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <FileText size={16} /> Đơn mua của tôi
                      </Link>
                      <Link
                        to="/user/settings"
                        className="dropdown-item"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <Settings size={16} /> Cài đặt tài khoản
                      </Link>
                      <div className="dropdown-divider"></div>
                      <button onClick={handleLogout} className="logout-btn">
                        <LogOut size={16} /> Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/login" className="login-btn">
                  Đăng nhập
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="nav-bottom">
          <div className="nav-bottom-container">
            <div className="nav-categories">
              <button
                className="category-menu-btn"
                onClick={() => setCategoryMenuOpen(!categoryMenuOpen)}
              >
                <Menu size={20} />
                <span>Danh mục sản phẩm</span>
              </button>
              {categoryMenuOpen && (
                <div className="category-dropdown-menu mega-menu">
                  {categories
                    .filter((cat) => !cat.parentId)
                    .map((parent) => (
                      <div key={parent.id} className="mega-menu-column">
                        <Link
                          to={`/product?category=${parent.id}`}
                          className="category-dropdown-item parent-item"
                          onClick={() => setCategoryMenuOpen(false)}
                        >
                          {parent.name}
                        </Link>
                        {categories
                          .filter((cat) => cat.parentId === parent.id)
                          .map((child) => (
                            <Link
                              key={child.id}
                              to={`/product?category=${child.id}`}
                              className="category-dropdown-item child-item"
                              onClick={() => setCategoryMenuOpen(false)}
                            >
                              {child.name}
                            </Link>
                          ))}
                      </div>
                    ))}
                </div>
              )}
            </div>
            <nav className="nav-links">
              <Link to="/" className="nav-link">
                Trang chủ
              </Link>
              <Link to="/product" className="nav-link">
                Tất cả sản phẩm
              </Link>
              <Link to="/sale" className="nav-link hot-link">
                Khuyến mãi 🔥
              </Link>
              <Link to="/post" className="nav-link">
                Tin tức điện lạnh
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;
