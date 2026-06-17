import { NavLink } from "react-router";
import logo from "/Utilities/IMG/Raise_logo_2-removebg-preview.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main-div">
        <div className="footer-sub-div">
          <div><img src={logo} alt="Raise Logo"className="footer-logo" /></div>

          
          <div>
            <ul className="footer-ul main-footer-links">
              <li><NavLink to="/why">Why Raise?</NavLink></li>
              <li><a href="">Success stories</a></li>
              <li><a href="">Company</a></li>
              <li><a href="">Our team</a></li>
              <li><a href="">Contact us</a></li>
            </ul>
            <div className="socialicons">
              <div><img src="/Utilities/ICONS/icons8-twitter-bird.svg" alt=""  className="socialicon"/></div>
              <div><img src="/Utilities/IMG/linkedin icon.png" alt=""  className="socialicon"/></div>
            </div>
          </div>

          
          <div>
            <ul className="footer-ul">
              <li className="bold">PRODUCT</li>
              <li>Funding</li>
              <li>Software</li>
              <li>Start up</li>
              <li>Scale up</li>
              <li>Enterprise</li>
            </ul>
          </div>

          
          <div>
            <ul className="footer-ul">
              <li className="bold">RESOURCES</li>
              <li>News</li>
              <li>Insights</li>
              <li>Product</li>
              <li>Advice</li>
              <li>IR35</li>
              <li>PAYE Calculator</li>
              <li>Glossary</li>
              <li>Support</li>
              <li>Log in</li>
            </ul>
          </div>
        </div>

        <hr className="mobileText footer-hr"></hr>
        
        <div className="footer-sub-divs">
          <p className="footer-main-paragraph">
            <span className="desktopText ralewayWhite">Sign up to our newsletter to receive the <br />
            latest inspiration and insights</span>
             <span className="mobileText ralewayWhite">Sign up to our newsletter to receive <br />the 
            latest inspiration and insights</span>
          </p>
          <label htmlFor="email" className="de">Email</label>
          <input type="email" placeholder="Email address" className="footer-input" />
          <p className="p3">
            By submitting you agree to our <a href="#">Privacy Policy</a>
          </p>
        </div>
      </div>

      <p className="footer-footer">
        © Raise &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Legal and Policies
      </p>
    </footer>
  );
}
