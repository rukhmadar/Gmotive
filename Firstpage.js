import { Phone} 
 from "lucide-react";
 
const Firstpage=()=>{
    return(
<nav className="motive-nav">
        <div className="nav-left">
          <div className="motive-logo">Motive</div>
          <div className="nav-links">
            <a href="/products">Products</a>
            <a href="/solutions">Solutions</a>
            <a href="/resources">Resources</a>
            <a href="/company">Company</a>
            <a href="/customers">Customers</a>
            
          </div>
        </div>

        
        <div className="nav-right">
          <a href="/login" className="login-button">Login</a>
          <a href="/ask-motive" className="ask-button">Ask Motive</a>
          <a href="call" className="call"><Phone size={24}/> Contact</a>

          <button className="get-started-button">Get Started</button>
        </div>
      </nav>
    )
}
export default Firstpage;
