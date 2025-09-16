import m1 from"../m1.jpg";
import e1 from "../e1.jpg";
import h1 from "../h1.jpg";
import hr from "../hr.jpg";
const Center=()=>
{
    return(
<div className="content-section">
 
  <div className="left-column">
    <div className="main-image-card">
      <img src={hr} alt="Motive Vision 25" className="main-image" />
      <div className="image-text-overlay">
  
      </div>
    </div>
  </div>

  <div className="right-column">
    <div className="header-text-container">
      <h2 className="section-heading">Discover what's new with Motive.</h2>
      <a href="#" className="view-all-btn">View all resources</a>
    </div>

    <div className="image-grid">
      
      <div className="grid-item">
        <div className="grid-image-box">
          <img src={m1} alt="Webinar 1" />
        </div>
        <div className="grid-text-content">
          <span className="eyebrow">ON-DEMAND WEBINAR</span>
          <h3 className="grid-title">Expert Advice: How to Maximize Fleet Safety</h3>
        </div>
      </div>

    
      <div className="grid-item">
        <div className="grid-image-box">
          <img src={h1} alt="Webinar 2" />
        </div>
        <div className="grid-text-content">
          <span className="eyebrow">ON-DEMAND WEBINAR</span>
          <h3 className="grid-title">Bridging the Gap: Connecting Drivers, Fleet Managers, and Data to Drive Productivity</h3>
        </div>
      </div>

    
      <div className="grid-item">
        <div className="grid-image-box">
          <img src={e1} alt="Industry News" />
        </div>
        <div className="grid-text-content">
          <span className="eyebrow">INDUSTRY NEWS</span>
          <h3 className="grid-title">Motive named #1 in Fleet Management across every segment.</h3>
        </div>
      </div>
    </div>

  
    <div className="bottom-text-container">
      <h3 className="product-updates">PRODUCT UPDATES</h3>
      <h2 className="announcement-title">Announced at Vision 25</h2>
      <p className="announcement-text">
        Unveiled at Vision 25, Motive's latest AI-powered products are transforming safety, fleet, spend, and workforce management — all in one connected platform.
      </p>
      <a href="#" className="learn-more-link">Learn more →</a>
    </div>
  </div>
</div>
    )
    

}
export default Center;