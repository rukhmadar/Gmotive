import background from "../background.jpg";

const H1=()=>
{
    return(

      <section className="hero-banner">

        <img 
          src={background}
          alt="Complex operations showcase" 
          className="banner-image"
        />
        

        <div className="banner-content">
          <h1 className="banner-heading">The most complex operations in the world trust Motive</h1>
          <div className="button-group">
            <a href="#" className="main-btn">
              Explore success stories
            </a>
            <a href="#" className="secondary-btn">
              <span className="play-icon">▶</span> Hear from our customers
            </a>
          </div>
        </div>
      </section>
    )
}
export default H1;