import cash from "/Utilities/IMG/raise-funding.png"
import style from "../Components/Why.module.css";
import success from "/Utilities/IMG/raise man 3.png";
import check from "/Utilities/ICONS/check symbol.svg";
import { NavLink } from "react-router";
import invoice from "/Utilities/ICONS/invoice fund.svg";
import onboarding from "/Utilities/IMG/raise-software.png";
import software from "/Utilities/IMG/Dedicated-support img.png";
import timesheets from "/Utilities/ICONS/timesheets.svg";
import workforce from "/Utilities/IMG/workforce image.png";
import analytics from "/Utilities/ICONS/analytics.svg";
import dollar from "/Utilities/ICONS/dollar symbol.svg";
import marketplace from "/Utilities/ICONS/marketplace.svg";
import payment from "/Utilities/ICONS/payment terms.svg";
import SectionSeven from "../Components/SectionSeven";
import invoicechasing from "/Utilities/ICONS/invoice chasing.svg";
import payroll from "/Utilities/ICONS/payroll.svg";
import webinar from "/Utilities/IMG/webinar image.png";
import dedicated from "/Utilities/IMG/Dedicated-support-team.jpg";
import Slider from "../Components/Slider";
import timesheetmobile from "/Utilities/ICONS/timesheets-mobile.svg";




export default function Why() {
    return(
        <>
        <section className= {style.firstSection}>
      <div className={style.firstSectiondiv}>
        <h4 className={style.firstSectionh3}>WHY RAISE?</h4>
        <h2>Unlock your potential</h2>
        <p><span className="desktopText tired">We give recruitment businesses the help they need to grow with <br /> invoice funding, contractor management and admin support.</span>
        <span className="mobileText prb">We give recruitment businesses the <br /> help they need to grow with invoice funding, contractor management and admin support.</span></p>
        <div><NavLink to="/quote"><button className="btn quote-btn">BOOK A DEMO</button></NavLink></div>
      </div>
      <div className={style.imgDiv}>
        <img src={success} alt="" className={style.firstSectionImg} />
      </div>
      </section>
       <section className={style.secondSection}>
          <h3>DISCOVER RAISE</h3>
          <h2><span className="desktopText pit">Growing your business on your terms <br />should be simple</span>
          <span className="mobileText pit">Growing your business on <br />your terms should be simple</span></h2>
       </section>
        <section className={style.thirdSection}>
          <div className={style.mumu}>
            <div className={style.subdiv}>
                <img src={dollar} alt="" className={style.check} />
                <h4>RECRUITMENT FINANCE</h4>
            </div>
            <h1><span className="desktopText">We advance your invoices and <br />pay your commission, too</span>
            <span className="mobileText">We advance your invoices and pay your <br /> commission, too</span></h1>
            <div><NavLink to="/quote"><button className="btn quote-btn">FIND OUT MORE</button></NavLink></div>
          </div>
          <div className={style.cashimgdiv}>
            <img src={cash} alt="" className={style.cashimg} />
          </div>
        </section>
        <section className={style.fourthSection}>
          <div className={style.fourthSectiondivs}>
            <div>
                <img src={invoice} alt="" />
            </div>
            <h2>Request funding for <br />your placement</h2>
            <p><span className="desktopText tired">Select the placements you need funding for and we'll manage them</span>
            <span className="mobileText prb">Select the placements you need <br /> funding for and we'll manage them</span></p>
          </div>
          <div className={style.fourthSectiondivs}>
            <div>
                <img src={payment} alt="" />
            </div>
            <h2><span className="desktopText recoleta-light">Full visibility at every stage</span>
            <span className="mobileText recoleta-light">Full visibility at every <br />stage</span></h2>
            <p><span className="desktopText tired">You can see when placements are approved and the status of timesheets</span>
            <span className="mobileText prb">You can see when placements are <br />approved and the status of timesheets</span></p>
          </div>
          <div className={style.fourthSectiondivs}>
            <div>
                <img src={marketplace} alt="" />
            </div>
            <h2><span  className="desktopText recoleta-light">You get a competitive rate</span><span  className="mobileText recoleta-light">You get a competitive <br />rate</span></h2>
            <p><span className="desktopText tired">We have market-leading rates to ensure you're getting the best value.</span>
            <span className="mobileText prb">We have market-leading rates to ensure <br /> you're getting the best value.</span></p>
          </div>
        </section>
        <section className={style.fifthSection}>
          <div>
            <img src={onboarding} alt="" className={style.cashimg} />
          </div>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check}/>
                <h4>SOFTWARE TO MANAGE CONTRACTORS</h4>
            </div>
            <h1><span className="desktopText">A simple experience that <br />makes your life easier</span>
            <span className="mobileText">A simple experience that makes your life easier</span></h1>
            <p><span className="desktopText tired">Our platform takes the process of timesheets, approvals and invoicing out of your hands so that you can focus on <br /> growing your business. It also has an intuitive dashboard <br /> with an overview of your contractors.</span>
            <span className="mobileText prb">Our platform takes the process of timesheets, approvals and invoicing out of your hands so that you can focus on growing your business. It also has an intuitive dashboard with an overview of your contractors.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">OUR PRODUCT</button></NavLink></div>
          </div>
        </section>
        <section className={style.characterSection}>
            <div className={style.characterSectiondivs}>
                <div className="desktopdiv"><img src={timesheets} alt="" /></div>
                <div className="mobilediv"><img src={timesheetmobile} alt="" /></div>
                <h2>Timesheets</h2>
                <p>A painless process to complete timesheets <br />with minimal effort <br /> required.</p>
            </div>
            <div className={style.characterSectiondivs}>
                <div><img src={analytics} alt="" /></div>
                <h2>Reporting</h2>
                <p>Our comprehensive <br /> reporting means you <br /> have full financial cost  <br /> control.</p>
            </div>
            <div className={style.characterSectiondivs}>
                <div><img src={invoicechasing} alt="" /></div>
                <h2>Updates</h2>
                <p>Instant notifications and updates to make sure everything runs <br />smoothly.</p>
            </div>
            <div className={style.characterSectiondivs}>
                <div><img src={payroll} alt="" /></div>
                <h2>Payments</h2>
                <p>Worry-free contractor payments without the <br /> need to chase their <br /> clients.</p>
            </div>
        </section>

        <section className={style.formSection}>
            <div className={style.div9}>
              <h1>See how Raise can help your business fly?</h1>
               <form
                            className={style.quoteform}
                            onSubmit={(e) => {
                             e.preventDefault();
                             const firstName = e.target.firstName.value.trim();
                             const email = e.target.email.value.trim();
                             const agree = e.target.agree.checked;
              
                     
                             document.querySelectorAll(".error").forEach((el) => (el.       innerText = ""));
              
                             let valid = true;
              
                             if (!firstName) {
                               document.getElementById("firstNameError").innerText =
                                 "First name is required.";
                               valid = false;
                             }
                            if (!email) {
                              document.getElementById("emailError").innerText =
                                "Email is required.";
                              valid = false;
                            } else if (!/\S+@\S+\.\S+/.test(email)) {
                              document.getElementById("emailError").innerText =
                                "Enter a valid email.";
                              valid = false;
                            }
                            if (!agree) {
                            document.getElementById("generalError").innerText =
                              "You must agree to the Terms of Service and Privacy     Policy.";
                            valid = false;
                          }
              
                            if (valid) {
                              window.location.href = "/thank-you"; 
                          }
                         }}
                         >
                    <div className={style.row}>
                      <div className={style.formgroup}>
                        <label>First Name*</label>
                        <input type="text" name="firstName" placeholder="First name" />
                        <p className="error" id="firstNameError"></p>
                      </div>
                      <div className={style.formgroup}>
                        <label>Email*</label>
                        <input type="email" name="email" placeholder="Work email" />
                        <p className="error" id="emailError"></p>
                      </div>
                    </div>
              
                    
                    <div className={style.checkboxgroup}>
                      <div><input type="checkbox" name="agree" /></div>
                      <label>I agree to the Terms of Service and Privacy Policy*</label>
                    </div>
              
                    <p className="error general-error" id="generalError"></p>
              
                    <div><button type="submit" className="btn quote-btn">
                      SUBMIT
                    </button></div>
                  </form>
            </div>
            <div>
                <img src={webinar} alt="" className={style.webinarimg}/>
            </div>
        </section>

        <section className={style.seventhSection}>
                  <div className={style.maindiv}>
                    <div>
                        <img src={dedicated} alt="" className={style.dedicatedimg} />
                    </div>
                    <div className={style.div2}>
                       <div className={style.subdiv}>
                        <img src={check} alt="" className={style.check} />
                        <h4>DEDICATED SUPPORT TEAM</h4>
                        </div>
                       <h1>Setting you up for excellence</h1>
                       <p><span className="desktopText tired">We’ll onboard your business and train you on our platform while gaining an understanding of your customer base and how you want to work.</span>
                       <span className="mobileText prb">We’ll onboard your business and train you on our platform while gaining an understanding of your customer base and how you want to work.</span></p>
                       <div><NavLink to="/quote"><button className="btn quote-btn">GET STARTED</button></NavLink></div> 
                    </div>
                  </div>
                </section>
        
        <section className={style.sixthSection}>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>CUSTOMER SUCCESS</h4>
            </div>
            <h1> Delivering a great experience</h1>
            <p><span className="desktopText tired">Your dedicated account manager will make sure you’re happy in the long run, answering questions and keeping you updated on new features.</span>
            <span className="mobileText prb">Your dedicated account manager will make sure you’re happy in the long run, answering questions and keeping you updated on new features.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">CONTACT US</button></NavLink></div>
          </div>
         <div>
            <img src={software} alt="" className={style.cashimg} />
          </div>
        </section>
    
       <Slider />
        <SectionSeven />
        </>
    )

}