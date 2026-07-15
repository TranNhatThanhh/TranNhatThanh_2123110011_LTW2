import React from "react";
import { Shield, Zap, Heart, Truck } from "lucide-react";
import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Values Section */}
      <div className="about-values">
        <div className="container">
          <h2 className="text-center mb-5">Giá trị cốt lõi</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <Shield size={32} />
              </div>
              <h3>Chất lượng hàng đầu</h3>
              <p>
                100% sản phẩm có nguồn gốc xuất xứ rõ ràng, đảm bảo chất lượng
                và độ bền.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Zap size={32} />
              </div>
              <h3>Giao hàng siêu tốc</h3>
              <p>
                Đóng gói cẩn thận, giao hàng nhanh chóng đến tận tay khách hàng
                trong vòng 2h.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Heart size={32} />
              </div>
              <h3>Tận tâm phục vụ</h3>
              <p>
                Đội ngũ chăm sóc khách hàng luôn sẵn sàng lắng nghe và hỗ trợ
                bạn 24/7.
              </p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <Truck size={32} />
              </div>
              <h3>Phủ sóng toàn quốc</h3>
              <p>Dù bạn ở đâu, chúng tôi cũng sẽ hỗ trợ lắp đặt tận nhà.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
