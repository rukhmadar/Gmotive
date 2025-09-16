import download from "../download.jpg";
import car1 from "../car1.jpg";
import car2 from "../car2.jpg";
import car3 from "../car3.jpg";
import car4 from "../car4.jpg";
import { BarChart2, Cloud, Cpu, Package, Settings, Shield } from "lucide-react";

const Secondpage = () => {
  return (
    <div className="body">
      <header className="blue-header">
        <h1 className="main-title">
          Media with 41 for Best Supply Chain & Logistics Software Products: Best Index
        </h1>
      </header>

     
      <div className="white-content">
        <h2 className="platform-title">INTEGRATED OPERATIONS PLATFORM</h2>
        <p className="platform-description">
          A fully integrated suite of products, powered by industry leading AI.
        </p>
      </div>

    
      <div className="paragraph-section">
        <p>
          Our platform delivers unmatched efficiency and reliability for your supply chain operations,
          combining cutting-edge technology with industry expertise to drive your business forward.
        </p>
      </div>

   
      <div className="image-grid-section">
        <img src={download} alt="Operations" className="main-grid-image" />
        <div className="grid-container">
          {[
            { icon: <Package size={32} className="grid-icon" />, text: "Products" },
            { icon: <Settings size={32} className="grid-icon" />, text: "Solutions" },
            { icon: <Cpu size={32} className="grid-icon" />, text: "Technology" },
            { icon: <Shield size={32} className="grid-icon" />, text: "Security" },
            { icon: <BarChart2 size={32} className="grid-icon" />, text: "Analytics" },
            { icon: <Cloud size={32} className="grid-icon" />, text: "Cloud" }
          ].map((item, index) => (
            <div className="grid-item" key={index}>
              <div className="image-box">{item.icon}</div>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {[
        { 
          reverse: false, 
          icon: "🛡️", 
          title: "DRIVER SAFETY", 
          heading: "Use the industry's most accurate AI to reduce risk on the road.", 
          sub: "AI-powered 360° visibility for every trip.", 
          body: "Protect your drivers with 360° visibility and AI that detects risks 4× more accurately than competitors. Coaching prompts and live safety scores help improve behavior in real time.", 
          img: car1, 
          badge: "Coached", 
          score: "89" 
        },
        { 
          reverse: true, 
          icon: "🚗", 
          title: "FLEET MONITORING", 
          heading: "Real-time fleet tracking for smarter operations.", 
          sub: "Stay updated with live AI-powered insights.", 
          body: "Track your entire fleet in real-time with AI analytics. Get instant alerts, improve routes, and ensure safety while reducing operational costs.", 
          img: car2, 
          badge: "In Motion", 
          score: "92" 
        },
        { 
          reverse: false, 
          icon: "⚡", 
          title: "PERFORMANCE", 
          heading: "Boost productivity with AI-driven insights.", 
          sub: "Optimize routes, save fuel, and maximize output.", 
          body: "Our AI ensures smarter decisions by analyzing live data. Improve uptime and efficiency while cutting unnecessary costs.", 
          img: car3, 
          badge: "Active", 
          score: "95" 
        },
        { 
          reverse: true, 
          icon: "🔒", 
          title: "SECURITY", 
          heading: "Ensure top-level protection for your operations.", 
          sub: "Advanced monitoring & AI-driven risk management.", 
          body: "Our platform delivers enterprise-grade security protocols and real-time monitoring to safeguard your fleet and data from any threats.", 
          img: car4, 
          badge: "Monitoring", 
          score: "99" 
        }
      ].map((feature, index) => (
        <div className="feature-section" key={index}>
          <div className="container">
            <div className={`feature-grid ${feature.reverse ? 'reverse' : ''}`}>
              <div className="content">
                <div className="eyebrow">
                  <span className="icon">{feature.icon}</span>
                  {feature.title}
                </div>
                <h2 className="feature-title">{feature.heading}</h2>
                <p className="feature-sub">{feature.sub}</p>
                <p className="feature-body">{feature.body}</p>
                <a className="btn" href="#">Learn more</a>
              </div>
              <div className="media">
                <div className="card">
                  <div className="frame">
                    <img src={feature.img} alt={feature.title} />
                    <div className="badge"><span className="dot"></span> {feature.badge}</div>
                    <div className="score"><span className="num">{feature.score}</span> {index % 2 === 0 ? 'Safety Score' : 'Efficiency'}</div>
                  </div>
                  <div className="card-footer"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Secondpage;