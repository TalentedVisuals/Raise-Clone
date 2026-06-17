import cash from "/Utilities/IMG/Cash flow image.png"
import style from "../Components/StartUp.module.css";
import success from "/Utilities/IMG/raise woman 2.png";
import check from "/Utilities/ICONS/check symbol.svg";
import { NavLink } from "react-router";
import dedicated from "/Utilities/IMG/Dedicated-support-team.jpg";
import onboarding from "/Utilities/IMG/onboarding img.png";
import software from "/Utilities/IMG/raise-software.png";
import business from "/Utilities/IMG/ecruitment-business-plan.png";
import workforce from "/Utilities/IMG/workforce image.png"

export default function StartUp() {
    return(
        <>
        <section className= {style.firstSection}>
      <div className="suc-first zada">
        <h4 className={style.firstSectionh3}>START UP RECRUITERS</h4>
        <h1 className={style.h1}><span className="desktopText">Whether you’re just getting started or you<span className="raleway">'</span>ve got your <br />first placement away</span>
        <span className="mobileText">Whether you’re just <br />getting started or <br />you<span className="raleway">'</span>ve got your first  <br /> placement away</span></h1>
        <p><span className="desktopText tired">We're here to help get you off the ground with advice, support and <br />funding that means you can focus on building your business</span>
        <span className="mobileText tired">We're here to help get you off the <br /> ground with advice, support and <br />funding that means you can focus on <br /> building your business</span></p>
        <div><NavLink to="/demo"><button className="btn quote-btn">BOOK  A  CALL</button></NavLink></div>
      </div>
      <div className={style.imgDiv}>
        <img src={success} alt="" className={style.firstSectionImg} />
      </div>
      </section>
       <section className={style.secondSection}>
          <h3>LIFE’S BETTER WITH RAISE</h3>
          <h2>All the support you need, on tap.</h2>
          <p>Raise is a distinctly different provider of funding, software and support, delivering an  <br /> effortless experience for you, for your first precious clients and for your candidates.</p>
    
       </section>
        <section className={style.thirdSection}>
          <div className={style.mumu}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>INVOICE FUNDING FOR ALL PLACEMENTS</h4>
            </div>
            <h1>Raise funds your contract and perm placements</h1>
            <p>Keeping your cash flow healthy, and candidates happy</p>
            <div><NavLink to="/quote"><button className="btn quote-btn">GET A QUOTE</button></NavLink></div>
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
               <div><NavLink to="/demo"><button className="btn quote-btn">BOOK A DEMO</button></NavLink></div> 
            </div>
          </div>
        </section>
        <section className={style.fifthSection}>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check}/>
                <h4>AN EXTENSION OF YOUR TEAM</h4>
            </div>
            <h1>Managing your book has never been easier.</h1>
            <p>We build a team around you and your business. You'll be allocated a Customer Success Manager, an Onboarding Agent and a dedicated Credit Controller. A dream team to help with every last detail of everything post placement.</p>
            <p>You make the deal, we take it from there.</p>
            <div><NavLink to="/quote"><button className="btn quote-btn">GET STARTED</button></NavLink></div>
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
                <h4>A GENUINE PARTNERSHIP THAT HAS YOUR BACK</h4>
            </div>
            <h1> <span className="desktopText">Getting you the best rates, as <br />you go from strength to <br />strength</span>
            <span className="mobileText">Getting you the best <br />rates, as you go from strength to strength</span></h1>
            <p>As you scale, we continue to source you the best funding <br />options at every stage from our funding partners.</p>
            <div><NavLink to="/quote"><button className="btn quote-btn">LETS TALK</button></NavLink></div>
          </div>
         
        </section>
        <section className={style.seventhSection}>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>OPTIONAL ACCOUNTING SERVICES</h4>
            </div>
            <h1><span className="desktopText">We can manage your books <br /><span className="raleway">(</span>as well as your book<span className="raleway">)</span></span>
            <span className="mobileText">We can manage your <br />books <span className="raleway">(</span>as well as your <br />book<span className="raleway">)</span></span></h1>
            <p><span className="desktopText tired">Whether you’re a recruitment startup or established SME,<br /> we can provide an accountancy package tailored to suit <br />your needs.</span>
            <span className="mobileText prb">Whether you’re a recruitment startup or <br /> established SME, we can provide an <br /> accountancy package tailored to suit your <br />needs.</span></p>
            <p><span className="desktopText tired">Keeping everything under one roof enables you to wholly <br /> focus on your clients and their requirements.</span>
            <span className="mobileText prb">Keeping everything under one roof enables<br /> you to wholly focus on your clients and their<br /> requirements.</span></p>
            <div><NavLink><button className="btn quote-btn">GET STARTED</button></NavLink></div>
          </div>
          <div>
            <img src={business} alt="" className={style.cashimg} />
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
        </>
    )

}