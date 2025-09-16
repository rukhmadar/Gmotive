import { CheckCircle, Award, Medal, ShieldCheck, Star, ThumbsUp } from 'lucide-react';
const Last=()=>
{
    return(
  <div className="motive-connect-container">
        <div className="motive-content-wrapper">
        
          <div className="motive-features-section">
            <p className="motive-connect-subheader">Connect with us</p>
            <h1 className="motive-main-headline">We'd love to show you around</h1>
            <p className="motive-intro-text">With Motive you can:</p>
            
            <ul className="motive-benefits-list">
              <li className="motive-benefit-item">
                <CheckCircle className="motive-benefit-icon" />
                <p>Comply with industry rules and regulations.</p>
              </li>
              <li className="motive-benefit-item">
                <CheckCircle className="motive-benefit-icon" />
                <p>Identify risks and automate driver coaching.</p>
              </li>
              <li className="motive-benefit-item">
                <CheckCircle className="motive-benefit-icon" />
                <p>Improve visibility and automate operations.</p>
              </li>
            </ul>

            <p className="motive-awards-label">Voted best in class across the board</p>
            
            <div className="motive-awards-container">
              <div className="motive-award-badge">
                <Award className="motive-award-icon" />
              </div>
              <div className="motive-award-badge">
                <Medal className="motive-award-icon" />
              </div>
              <div className="motive-award-badge">
                <ShieldCheck className="motive-award-icon" />
              </div>
              <div className="motive-award-badge">
                <Star className="motive-award-icon" />
              </div>
              <div className="motive-award-badge">
                <ThumbsUp className="motive-award-icon" />
              </div>
            </div>
          </div>

  
          <div className="motive-form-section">
            <h2 className="motive-form-title">Schedule a tour</h2>
            <form className="motive-contact-form">
              <div className="motive-name-fields">
                <input 
                  type="text" 
                  placeholder="First name" 
                  className="motive-form-input" 
                />
                <input 
                  type="text" 
                  placeholder="Last name" 
                  className="motive-form-input" 
                />
              </div>
              <input 
                type="text" 
                placeholder="Phone number" 
                className="motive-form-input" 
              />
              <input 
                type="email" 
                placeholder="Company email" 
                className="motive-form-input" 
              />
              <input 
                type="text" 
                placeholder="Company name" 
                className="motive-form-input" 
              />
              <select className="motive-form-select">
                <option value="">Fleet size</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-100">51-100</option>
                <option value="100+">100+</option>
              </select>
              <button type="submit" className="motive-submit-btn">
                Get a tour
              </button>
              <p className="motive-form-disclaimer">
                By clicking "Get a tour", I acknowledge receipt of the Motive Privacy Policy.
              </p>
            </form>
          </div>
        </div>
      </div>
    )
}
export default Last;