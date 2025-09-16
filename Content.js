import { PlayIcon } from 'lucide-react';

const Content=()=>
{
    return(
        <div className="main-content">
        <div className="hero-section">
          <div className="hero-content">
            <h1>AI that makes your operations safer and more efficient.</h1>
            <p>One platform to help improve the <strong>Safety</strong>, <strong>Productivity</strong>, and <strong>Profitability</strong> of your operations.</p>
            <p>Discover what Motive can do (1:25)</p>
            <div className="cta-buttons">
              <button className="primary-button">Get started</button>
              <button className="secondary-button">Watch demo</button>
                
            </div>
          </div>
        </div>

        <div className="video-section">
          <div className="video-thumbnail">
            
            <div className="play-icon">
              <PlayIcon/>
              </div>
          
          </div>
    
        </div>
      </div>
    )

    
}
export default Content;