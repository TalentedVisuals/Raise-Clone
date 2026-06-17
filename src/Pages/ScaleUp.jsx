import cash from "/Utilities/IMG/business-p.jpeg"
import style from "../Components/ScaleUp.module.css";
import success from "/Utilities/IMG/raise man 3.png";
import check from "/Utilities/ICONS/check symbol.svg";
import { NavLink } from "react-router";
import dedicated from "/Utilities/IMG/solution image-p.jpeg";
import onboarding from "/Utilities/IMG/better exprience.jpeg";
import software from "/Utilities/IMG/team-p.jpeg";
import about from "/Utilities/IMG/about image.png";
import workforce from "/Utilities/IMG/workforce image.png";
import orange from "/Utilities/ICONS/orange shape.svg"

export default function ScaleUp() {
    return(
        <>
        <section className= {style.firstSection}>
      <div className="suc-first zada deed">
        <h4 className={style.firstSectionh3}>SCALE UP RECRUITERS</h4>
        <h1 className={style.h1}><span className="desktopText">Whether you’re getting ready <br />to scale or you<span className="raleway">'</span>re already out <br />the blocks</span>
        <span className="mobileText">Whether you’re  <br />getting ready to scale <br />or you<span className="raleway">'</span>re already out <br /> the blocks</span></h1>
        <p><span className="desktopText tired">We're here to help get you to the next level with support and <br />funding that means you can focus on scaling your business</span>
        <span className="mobileText tired">We're here to help get you to the <br /> next level with support and <br />funding that means you can focus on <br /> scaling your business</span></p>
        <div><NavLink to="/demo"><button className="btn quote-btn">BOOK  A  CALL</button></NavLink></div>
      </div>
      <div className={style.imgDiv}>
        <img src={success} alt="" className={style.firstSectionImg} />
      </div>
      </section>
       <section className={style.secondSection}>
          <h3>LIFE’S BETTER WITH RAISE</h3>
          <h2>Experience frictionless.</h2>
          <p>Raise is a distinctly different provider of funding, software and support, delivering an  <br /> effortless experience for you, for your clients and for your candidates.</p>
    
       </section>
        <section className={style.thirdSection}>
          <div className={style.mumu}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>INVOICE FUNDING FOR ALL PLACEMENTS</h4>
            </div>
            <h1><span className="desktopText">Raise provides the funding to <br />keep your cashflow healthy.</span>
            <span className="mobileText">Raise provides the <br /> funding to keep your <br /> cashflow healthy.</span></h1>
            <p><span className="desktopText tired">Whether its permanent or contract, Raise can help you fund <br />any invoice you need. We’ll even pay your commission too! <br /> Invoices are paid in full and on time. Keeping your cash flow <br /> healthy, and your candidates happy.</span>
            <span className="mobileText prb">Whether its permanent or contract, Raise can help you fund any invoice you need. We’ll even pay your commission too! Invoices are paid in full and on time. <br />Keeping your cash flow healthy, and your candidates happy.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">BOOK A FREE DEMO</button></NavLink></div>
          </div>
          <div className={style.cashimgdiv}>
            <img src={cash} alt="" className={style.cashimg} />
          </div>
        </section>
        <section className={style.fourthSection}>
          <div className={style.maindiv}>
            <div>
                <img src={dedicated} alt="" className={style.dedicatedimg} />
            </div>
            <div className={style.div2}>
               <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>WE TAKE CARE OF THE ADMIN</h4>
                </div>
               <h1>Free up time and headspace.</h1>
               <p><span className="desktopText tired">At Raise, we provide the software and support to free up <br />more of your time. Chasing payments, managing <br />timesheets, onboarding candidates and clients - all through <br /> a simple and intuitive platform. So that’s a load off your mind.</span>
               <span className="mobileText prb">At Raise, we provide the software and support <br />to free up more of your time. Chasing <br />payments, managing timesheets, onboarding <br /> candidates and clients - all through a simple<br /> and intuitive platform. So that’s a load off <br /> your mind.</span></p>
               <div><NavLink to="/demo"><button className="btn quote-btn">BOOK A FREE DEMO</button></NavLink></div> 
            </div>
          </div>
        </section>
        <section className={style.fifthSection}>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check}/>
                <h4>CANDIDATES HAVE A DISTINCTLY BETTER <br />EXPERIENCE</h4>
            </div>
            <h1><span className="desktopText">Placing candidates has never <br />been easier.</span>
            <span className="mobileText">Placing candidates has never been easier.</span></h1>
            <p><span className="desktopText tired">With more time to focus on what you love, you’ll be able to <br /> place more candidates. What’s more, their onboarding and payments will run smoothly, so they’ll have the best <br />experience with you.</span>
            <span className="mobileText prb">With more time to focus on what you love, you’ll be able to place more candidates. What’s more, their onboarding and payments will run smoothly, so they’ll have the best experience with you.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">BOOK A FREE DEMO</button></NavLink></div>
          </div>
          <div>
            <img src={onboarding} alt="" className={style.cashimg} />
          </div>
        </section>
        <section className={style.sixthSection}>
           <div>
            <img src={software} alt="" className={style.cashimg} />
          </div>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>KEEPING YOUR CASHFLOW HEALTHY</h4>
            </div>
            <h1> Funding that’s tailored to you.</h1>
            <p><span className="desktopText tired">We use a range of inputs to provide optimised funding  <br /> with a real-time instant decision, tailored rates and <br />seamless payments.</span>
            <span className="mobileText prb">We use a range of inputs to provide optimised funding  <br /> with a real-time instant decision, tailored rates <br />and seamless payments.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">BOOK A FREE DEMO</button></NavLink></div>
          </div>
         
        </section>
    
        <section className={style.eightSection}>
          <div className={style.div8}>
            <div className={style.div9}>
              <h4>READY TO GROW ON YOUR TERMS</h4>
              <h1>Free up time, cashflow, and headspace. Sign up today.</h1>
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
                      LETS GO
                    </button></div>
                  </form>
            </div>
            <div className={style.workimgdiv}>
              <img src={workforce} alt="" className={style.workimg}/>
            </div>
          </div>
        </section>
        <section className={style.lastSection}>
         <div className={style.div10}>
            <h1><span className="desktopText">Request a quote and we could have <br /> your funding in place tomorrow</span>
            <span className="mobileText">Request a quote and we could have your funding in place tomorrow</span></h1>
            <div><button className="btn quote-btn">GET A QUOTE</button></div>
         </div>
         <div className={style.orangediv}>
           <img src={orange} alt="" className={style.orange} />
         </div>
         <div>
            <img src={about} alt="" className={style.aboutimg} />
         </div>

        </section>
        </>
    )

}