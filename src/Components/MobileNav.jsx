import React, { useState, useEffect } from "react";
import { NavLink } from "react-router";


const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false); 
  const [activeDropdown, setActiveDropdown] = useState(null); 
  const [scrolled, setScrolled] = useState(false); 

  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 
  useEffect(() => {
    document.body.classList.toggle("no-scroll", isOpen);
  }, [isOpen]);

  
  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <nav className={`mobilenav ${scrolled ? "scrolled" : ""}`}>
      
     <NavLink to="/"> <img
        src="./Utilities/IMG/Raise_logo-removebg-preview.png"
        alt="logo"
        className="mobile-img"
      /></NavLink>

      
      <div className={`mobile-div ${isOpen ? "show" : ""}`}>
        
        <div className="close-btn-toggle">
          <div className="close-icon" onClick={() => setIsOpen(false)}>
            <img src="./Utilities/ICONS/close icon.svg" alt="close" />
          </div>
          <div className="mobilenav-login">
            <a href="#">LOG IN</a>
          </div>
        </div>

        
        <ul className="mobile-ul">
          
          <li>
            <div
              className="mobilenav-link-div"
              onClick={() => toggleDropdown(0)}
            >
              <a href="#">Why Raise?</a>
              <div>
                <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className={`arrowdown ${
                    activeDropdown === 0 ? "rotate" : ""
                  }`}
                />
              </div>
            </div>
            <div
              className={`mobile-dropdown ${
                activeDropdown === 0 ? "show" : ""
              }`}
            >
              <NavLink to="/start-up" className="link-card">
                <div>
                  <h3 className="deepgreen-h3">Start up</h3>
                  <div className="why-mobile">
                    <p>
                      The perfect solution for <br />
                      new start recruitment <br />
                      businesses
                    </p>
                    <div>
                      <img
                        src="./Utilities/ICONS/arrow rightt.svg"
                        alt="arrow"
                      />
                    </div>
                  </div>
                </div>
              </NavLink>
              <NavLink to="scale-up" className="link-card">
                <div>
                  <h3 className="green-h3">Scale up</h3>
                  <div className="why-mobile">
                    <p>
                      Supporting established <br />
                      businesses as they grow
                    </p>
                    <div>
                      <img
                        src="./Utilities/ICONS/arrow rightt.svg"
                        alt="arrow"
                      />
                    </div>
                  </div>
                </div>
              </NavLink>
              <NavLink to="/enterprise" className="link-card">
                <div>
                  <h3 className="pink-h3">Enterprise</h3>
                  <div className="why-mobile">
                    <p>
                      Reducing costs and <br />
                      inefficiences for large <br />
                      companies with volume
                    </p>
                    <div>
                      <img
                        src="./Utilities/ICONS/arrow rightt.svg"
                        alt="arrow"
                      />
                    </div>
                  </div>
                </div>
              </NavLink>
            </div>
          </li>

          
          <li>
            <div
              className="mobilenav-link-div"
              onClick={() => toggleDropdown(1)}
            >
              <a href="#">Product</a>
              <div>
                <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className={`arrowdown ${
                    activeDropdown === 1 ? "rotate" : ""
                  }`}
                />
              </div>
            </div>
            <div
              className={`mobile-dropdown ${
                activeDropdown === 1 ? "show" : ""
              }`}
            >
              <a className="mobile-dropdown-link">Funding</a>
              <a className="mobile-dropdown-link">Software</a>
              <a className="mobile-dropdown-link">Support</a>
            </div>
          </li>

          
          <li>
            <a href="#" className="special">
              Success Stories
            </a>
          </li>

          
          <li>
            <div
              className="mobilenav-link-div"
              onClick={() => toggleDropdown(2)}
            >
              <a href="#">Company</a>
              <div>
                <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className={`arrowdown ${
                    activeDropdown === 2 ? "rotate" : ""
                  }`}
                />
              </div>
            </div>
            <div
              className={`mobile-dropdown ${
                activeDropdown === 2 ? "show" : ""
              }`}
            >
              <a className="mobile-dropdown-link">About us</a>
              <a className="mobile-dropdown-link">Our team</a>
              <a className="mobile-dropdown-link">Contact us</a>
            </div>
          </li>

          
          <li>
            <div
              className="mobilenav-link-div"
              onClick={() => toggleDropdown(3)}
            >
              <a href="#">Resources</a>
              <div>
                <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className={`arrowdown ${
                    activeDropdown === 3 ? "rotate" : ""
                  }`}
                />
              </div>
            </div>
            <div
              className={`mobile-dropdown dad ${
                activeDropdown === 3 ? "show" : ""
              }`}
            >
              <div className="resur-div">
                <a>News</a>
                <a>Insights</a>
                <a>Products</a>
                <a>Advice</a>
              </div>
              <hr />
              <div className="recur-div">
                <div>
                  <img
                    src="./Utilities/IMG/raise-hishem.png"
                    alt="podcast"
                    className="recur-img"
                  />
                </div>
                <h1 className="recur-header">
                  The Recruitment <br /> Mentors Podcast
                </h1>
              </div>
            </div>
          </li>
        </ul>

    
        <button className="mobilenav-btn">GET A QUOTE</button>
      </div>

     
      <div className="toggle-btn" onClick={() => setIsOpen(true)}>
        <div className="line line-1"></div>
        <div className="line line-2"></div>
        <div className="line line-3"></div>
      </div>
    </nav>
  );
};

export default MobileNav;
