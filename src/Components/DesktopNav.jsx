import { NavLink } from "react-router";
import logo from "/Utilities/IMG/Raise_logo-removebg-preview.png";
import background from "/Utilities/IMG/Blob.png";
import mySvg from "/Utilities/ICONS/check icon.svg";
import side from "/Utilities/ICONS/arrow rightt.svg";
import funding from "/Utilities/ICONS/funding svg.svg";
import support from "/Utilities/ICONS/support svg.svg";
import workforce from "/Utilities/ICONS/workforce svg.svg";
import tim from "/Utilities/IMG/tim-bailey-bea-stafford-leadership.png";
import dedicated from "/Utilities/IMG/Dedicated-support-team.jpg";
import pink from "/Utilities/IMG/pink.png";
import raise from "/Utilities/IMG/raise-hishem.png";






export default function Navbar() {
  return (
    <nav>
      <NavLink to="/" className="logo-link">
        <img src={logo} alt="Raise Logo" className="logo" />
      </NavLink>

      <ul className="navbar-menu">
        
        <li className="menu-item has-dropdown">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "navcontent-link active-link" : "navcontent-link"
            }
          >
            Why Raise? <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className="arrow2"/>
          </NavLink>
          <div className="dropdown"  style={{ backgroundImage: `url(${background})`, backgroundSize: "contain", backgroundRepeat: "no-repeat",  gridTemplateColumns: "1fr 3fr", gap: "100px" }}>
            <div style={{display: "flex", flexDirection: "column", gap: "15px"}}>
              <h1 style={{fontSize: "44px", fontWeight: "lighter"}}>For every Stage</h1>
              <p style={{fontSize: "18px"}}>
                Raise powers recruitment <br />businesses at every stage, with <br /> funding,
                back office and contractor <br /> management solutions.
              </p>
              <div><NavLink to="/demo"><button className="btn quote-btn">BOOK A DEMO</button></NavLink></div>
            </div>
           <div style={{display: "flex", gap: "80px", marginLeft: "100px"}}> <NavLink to="/start-up" className="navlinks"><div style={{display: "flex", flexDirection: "column", gap: "20px"}} className="sublet">
              <div><img src= {mySvg} alt="" /></div>
              <h2 style= {{fontSize: "32px"}}>Start up</h2>
              <div style= {{display: "flex", gap: "20px"}}><p style= {{fontSize: "18px", fontWeight: "lighter"}}>The perfect <br /> solution for new <br />start recruitment <br />businesses</p>
              <div><img src= {side} alt="" /></div> </div>
            </div></NavLink>
            <NavLink to="/scale-up" className="navlinks"><div style={{display: "flex", flexDirection: "column", gap: "20px"}} className="sublet">
              <div><img src= {mySvg} alt="" /></div>
              <h2 style= {{fontSize: "32px", color: "#bde7ff"}}>Scale up</h2>
              <div style= {{display: "flex", gap: "20px"} } ><p style= {{fontSize: "18px", fontWeight: "lighter"}}>Supporting <br />established <br /> businesses as <br /> they grow</p> 
              <div><img src= {side} alt="" /></div></div>
            </div></NavLink>
            <NavLink to="/enterprise" className="navlinks"><div style={{display: "flex", flexDirection: "column", gap: "20px"}} className="sublet" >
              <div><img src= {mySvg} alt="" /></div>
              <h2 style= {{fontSize: "32px", color: "#ffdade"}}>Enterprise</h2>
              <div style= {{display: "flex", gap: "20px"}}><p style= {{fontSize: "18px", fontWeight: "lighter"}}>
                Reducing costs <br />and inefficiencies <br /> for large companies <br />with
                volume
              </p> 
              <div><img src= {side} alt="" /></div></div>
            </div></NavLink>
            </div>
          </div>
        </li>

        
        <li className="menu-item has-dropdown">
          <NavLink
            to="/product"
            className={({ isActive }) =>
              isActive ? "navcontent-link active-link" : "navcontent-link"
            }
          >
            Product <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className="arrow2"/>
          </NavLink>
          <div className="dropdown" style={{ backgroundImage: `url(${background})`, backgroundSize: "contain", backgroundRepeat: "no-repeat",  gridTemplateColumns: "1fr 3fr", gap: "100px"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "15px"}}>
              <h1 style={{fontSize: "44px", fontWeight: "lighter"}}>Our Product</h1>
              <p style={{fontSize: "18px"}}>
                A frictionless contractor placement experience for everyone
              </p>
              <div><button className="btn quote-btn">FIND OUT MORE</button></div>
            </div>
           <div style={{display: "flex", gap: "20px", marginLeft: "80px", flexDirection: "column"}}> 
            <h3>Features</h3>
            <div style={{display: "flex", gap: "80px"}}>
              <div className= "sublet" style = {{display: "flex", flexDirection: "column", gap: "20px"}}>
              <div><img src={funding} alt="" /></div>
              <h2 style= {{ fontSize: "32px", fontWeight: "lighter"}}>Funding</h2>
              <p style= {{fontSize: "18px"}}>The right financing for <br /> your business every <br /> single time</p>
            </div>
            <div className= "sublet" style = {{display: "flex", flexDirection: "column", gap: "20px"}}>
              <div><img src={workforce} alt="" /></div>
              <h2 style= {{ fontSize: "32px", fontWeight: "lighter"}}>Software</h2>
              <p style= {{fontSize: "18px"}}>
                Get the full picture with <br /> timesheets, invoices and <br /> performance
                analytics
              </p>
            </div>
            <div className= "sublet" style = {{display: "flex", flexDirection: "column", gap: "20px"}}>
              <div><img src= {support} alt="" /></div>
              <h2 style= {{ fontSize: "32px", fontWeight: "lighter"}}>Support</h2>
              <p style= {{fontSize: "18px"}}>
                Our customer success <br /> team becomes a natural <br />extension of your
                team
              </p>
            </div></div>
            </div>
          </div>
        </li>

        
        <li>
          <NavLink
            to="/success-stories"
            className={({ isActive }) =>
              isActive ? "navcontent-link active-link" : "navcontent-link"
            }
          >
            Success Stories
          </NavLink>
        </li>

        <li className="menu-item has-dropdown">
          <NavLink
            to="/company"
            className={({ isActive }) =>
              isActive ? "navcontent-link active-link" : "navcontent-link"
            }
          >
            Company <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className="arrow2"/>
          </NavLink>
          <div className="dropdown" style={{ backgroundImage: `url(${pink})`, backgroundSize: "contain", backgroundRepeat: "no-repeat",  gridTemplateColumns: "1fr 3fr", gap: "100px"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "20px", marginTop: "30px"}}>
              <h1 style={{fontSize: "44px", fontWeight: "lighter"}}>Company</h1>
              <p style={{fontSize: "18px"}}>
                Find out more about Raise and how we put care at the heart of
                everything we do
              </p>
             <div style={{display: "flex", gap: "10px"}}>
              <button className="btn quote-btn">ABOUT US</button>
              <button className="btn login-btn">CONTACT US</button>
              </div> 
            </div>
            <div style={{display: "flex", gap: "50px"}}>
              <div style= {{display: "flex", flexDirection: "column", gap: "30px", cursor: "pointer"}}>
              <h3>ABOUT US</h3>
              <div><img src= {tim} alt=""  style={{width: "400px"}}/></div>
             <div style={{display: "flex", justifyContent: "space-between"}}>
              <p style= {{fontSize: "18px"}}>
                We have the know-how to help recruitment <br /> businesses up their game
              </p>
              <div><img src= {side} alt="" /></div>
             </div> 
            </div>
            <div style= {{display: "flex", flexDirection: "column", gap: "30px", cursor: "pointer"}}>
              <h3>OUR TEAM</h3>
              <div><img src= {dedicated} alt=""  style={{width: "400px"}}/></div> 
              <div style={{display: "flex", justifyContent: "space-between"}}>
                <p style= {{fontSize: "20px"}}>
                We are a group of change-makers powering the <br />recruiters of tomorrow
               </p>
               <div><img src= {side} alt="" /></div>
              </div>
            </div> </div> 
          </div>
        </li>

        <li className="menu-item has-dropdown">
          <NavLink
            to="/resources"
            className={({ isActive }) =>
              isActive ? "navcontent-link active-link" : "navcontent-link"
            }
          >
            <span className="navlink-text">Resources</span> <img
                  src="./Utilities/ICONS/keyboard arrow down.svg"
                  alt="arrow"
                  className="arrow2"/>
          </NavLink>
          <div className="dropdown"  style={{ gridTemplateColumns: "1fr 3fr", gap: "100px"}}>
            <div style={{display: "flex", flexDirection: "column", gap: "20px", marginTop: "30px"}}>
              <h1 style={{fontSize: "44px", fontWeight: "lighter"}}>Resources</h1>
              <p style={{fontSize: "18px"}}>Explore industry insights or visit our help centre</p>
              <div style={{display: "flex", gap: "10px"}}>
               <button className="btn quote-btn">INSIGHTS</button>
               <button className="btn login-btn">HELP CENTRE</button>
              </div>
            </div>
            <div style={{display: "flex", gap: "150px"}}>
              <div style={{display: "flex", gap: "5px", flexDirection: "column"}}>
               <h3 style={{marginLeft: "15px"}}>RESOURCE LIBRARY</h3>
               <div className="suc-three">
                <div className= "bata">
                  <h2>News</h2>
                  <p>The latest industry news</p>
                </div>
                <div className = "sidex"><img src= {side} alt="" /></div>
                
              </div>
              <div className="suc-three" >
                <div className= "bata">
                 <h2>Insights</h2>
                 <p>Read our thought pieces</p>
                </div>
                <div className = "sidex"><img src= {side} alt="" /></div>
               
              </div>
              <div className="suc-three">
                <div className= "bata">
                 <h2>Product</h2>
                 <p>The latest product updates</p>
                </div>
                 <div className = "sidex"><img src= {side} alt="" /></div>
                
              </div>
              <div className="suc-three">
                <div className= "bata">
                 <h2>Advice</h2>
                 <p>Looking for a helping hand?</p>
                </div>
                <div className = "sidex"><img src= {side} alt="" /></div>
                
              </div>
            </div>
            <div style={{display: "flex", flexDirection: "column", gap: "20px", cursor: "pointer"}}>
              <div><img src= {raise} alt=""  style={{width: "450px", borderRadius: "8px"}}/></div>
              <div style={{display: "flex", gap: "10px", alignItems: "center"}}>
                <div className="smallnews">NEWS</div>
                <h4>3 MINUTE READ</h4>
              </div>
              <h1 style={{fontWeight: "lighter", fontSize: "32px"}}>The Recruitment Mentors Podcast</h1>
            </div>
          </div>
        </div>
        </li>
      </ul>

      <div className="nav-btn-holder">
        <button className="btn login-btn">LOG IN</button>
        <NavLink to="/quote"><button className="btn quote-btn">GET A QUOTE</button></NavLink>
      </div>
    </nav>
    
  );
}
