import cash from "/Utilities/IMG/Cash flow image.png"
import style from "../Components/Enterprise.module.css";
import success from "/Utilities/IMG/raise woman 2.png";
import check from "/Utilities/ICONS/check symbol.svg";
import { NavLink } from "react-router";
import dedicated from "/Utilities/IMG/business-p.jpeg";
import onboarding from "/Utilities/IMG/Product-Software-p.png";
import software from "/Utilities/IMG/team-p.jpeg";
import workforce from "/Utilities/IMG/workforce image.png";
import santadar from "/Utilities/ICONS/santander lg.svg";
import bibby from "/Utilities/ICONS/bibby lg.svg";
import aldermore from "/Utilities/ICONS/aldermore lg.svg";
import investec from "/Utilities/ICONS/investec lg.svg";
import lloyds from "/Utilities/ICONS/lloyds lg.svg";
import logo from "/Utilities/IMG/Raise_logo_2-removebg-preview.png";
import checkicon from "/Utilities/ICONS/check icon.svg";
import close from "/Utilities/ICONS/close icon2.svg";

export default function Enterprise() {
    return(
        <>
        <section className= {style.firstSection}>
      <div className="suc-first zada">
        <h4 className={style.firstSectionh3}>BUILT FOR THE ENTERPRISE</h4>
        <h1 className={style.h1}><span className="desktopText">The modern recruitment funding platform.</span>
        <span className="mobileText">The modern recruitment funding platform.</span></h1>
        <p><span className="desktopText tired">Raise is a recruitment funding marketplace that connects recruitment agencies to off-market invoice discounting and provides best in class software to manage your entire contingent book</span>
        <span className="mobileText tired">Raise is a recruitment funding marketplace that connects recruitment agencies to off-market invoice discounting and provides best in class software to manage your entire contingent book</span></p>
        <div><NavLink to="/demo"><button className="btn quote-btn">BOOK  A  CALL</button></NavLink></div>
      </div>
      <div className={style.imgDiv}>
        <img src={success} alt="" className={style.firstSectionImg} />
      </div>
      </section>
       <section className={style.secondSection}>
          <h3>UNBEATABLE RATES</h3>
          <h2>A funding marketplace</h2>
          <p>Traditional funders love agencies that use Raise. and we'll continue to get you access <br /> to the best funding rates possible while you're with us.</p>
          <div className={style.logosdiv}>
            <img src={santadar} alt="" />
            <img src={bibby} alt="" />
            <img src={aldermore} alt="" />
            <img src={investec} alt="" />
            <img src={lloyds} alt="" />
          </div>
       </section>
        <section className={style.thirdSection}>
          <div className={style.mumu}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>OFF<span className="raleway">-</span>MARKET FUNDING OPTIONS</h4>
            </div>
            <h1>Funding options on tap</h1>
            <p><span className="desktopText tired">Whether its permanent or contract, Raise connects you to <br /> the best funding for your business. Traditional funders get <br /> access to great recruitment agencies, whilst the platform reduces their cost to serve and minimises the risks typically associated with recruitment supply chains.</span>
            <span className="mobileText prb">Whether its permanent or contract, Raise <br />connects you to  the best funding for your business. Traditional funders get access to great recruitment agencies, whilst the <br />platform reduces their cost to serve and minimises the risks typically associated with recruitment supply chains.</span></p>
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
                <h4>THE FULLY MANAGED SOLUTION</h4>
                </div>
               <h1>Say hi to the system that replaces all your lengthy and costly processes and tools.</h1>
               <p><span className="desktopText tired">At Raise, we provide the software and support to free up <br />more of your time. Managing your invoice finance facility, collections, payments, timesheets, onboarding candidates <br />and clients - all through a simple and intuitive platform.</span>
               <span className="mobileText prb">At Raise, we provide the software and support <br />to free up more of your time. Managing your invoice finance facility, collections, payments, timesheets, onboarding candidates and clients - all through a simple and intuitive platform.</span></p>
               <div><NavLink to="/demo"><button className="btn quote-btn">BOOK A DEMO</button></NavLink></div> 
            </div>
          </div>
        </section>
        <section className={style.fifthSection}>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check}/>
                <h4>AN EXPERIENCE LOVED BY CANDIDATES</h4>
            </div>
            <h1><span className="desktopText">Managing placements has <br />never been easier.</span>
            <span className="mobileText">Managing placements<br /> has never been easier.</span></h1>
            <p><span className="desktopText tired">With more time to focus on what you love, you’ll be able to place more candidates. What’s more, their onboarding and payments will run smoothly, so they’ll have the best <br />experience with you.</span>
            <span className="mobileText prb">With more time to focus on what you love, you’ll be able to place more candidates. <br /> What’s more, their onboarding and payments will run smoothly, so they’ll have the best <br />experience with you.</span></p>
            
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
                <h4>FUNDING, ON YOUR TERMS</h4>
            </div>
            <h1> Funding that’s tailored to you.</h1>
            <p><span className="desktopText tired">We work with most of the traditional funding market and act <br />as an extension of your business to continue to find you the <br /> best options for you and the business proactively.</span>
            <span className="mobileText prb">We work with most of the traditional funding market and act as an extension of your business to continue to find you the best options for you and the business proactively.</span></p>
            <p><span className="desktopText tired">We'll run you through all of your options and we'll support <br /> you strategically with any constraints when you're up and <br />running.</span>
            <span className="mobileText prb">We'll run you through all of your options and we'll support you strategically with any constraints when you're up and running.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">BOOK A CALL</button></NavLink></div>
          </div>
         
        </section>
        <section className={style.seventhSection}>
          <div className={style.mumu2}>
            <div className={style.subdiv}>
                <img src={check} alt="" className={style.check} />
                <h4>INSURANCE THAT’S BUILT FOR YOU</h4>
            </div>
            <h1>A credit insurance policy that makes business possible</h1>
            <p><span className="desktopText tired">We’ll broker you a policy with one of our insurance partners <br /> that delivers the protection that you need today and the flexibility you’ll need tomorrow.</span>
            <span className="mobileText prb">We’ll broker you a policy with one of our insurance partners that delivers the <br />protection that you need today and the flexibility you’ll need tomorrow.</span></p>
            <p><span className="desktopText tired">What's more? We'll manage your limits and any claims.</span>
            <span className="mobileText prb">What's more? We'll manage your limits and <br />any claims.</span></p>
            <div><NavLink to="/quote"><button className="btn quote-btn">GET STARTED</button></NavLink></div>
          </div>
          <div>
            <img src={onboarding} alt="" className={style.cashimg} />
          </div>
        </section>
        <section className={style.tablesection}>
            <div className={style.tablediv}>
                <table className={style.comparisontable}>
                 <thead>
                   <tr>
                     <th className={style.featurescol}><h4>FEATURES</h4></th>
                     <th className={style.logocol}>
                    <img src={logo} alt="Logo" className={style.logo} />
                     </th>
                     <th className={style.othercol}>
                       <p>Other <br /> funding <br /> options</p>
                     </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={style.featurestd}>Access to multiple funders</td>
                    <td className={style.greencol}><img src={checkicon} alt="" /></td>
                    <td><img src={close} alt="" /></td>
                  </tr>
                  <tr>
                    <td className={style.featurestd}>Fully managed facility</td>
                    <td className={style.greencol}><img src={checkicon} alt="" /></td>
                    <td><img src={close} alt="" /></td>
                  </tr>
                  <tr>
                    <td className={style.featurestd}>Dedicated operational team</td>
                    <td className={style.greencol}><img src={checkicon} alt="" /></td>
                    <td><img src={close} alt="" /></td>
                  </tr>
                  <tr>
                    <td className={style.featurestd}>Full prepayment flexibility</td>
                    <td className={style.greencol}><img src={checkicon} alt="" /></td>
                    <td><img src={close} alt="" /></td>
                  </tr>
                  <tr>
                    <td className={style.featurestd}>A credit policy in your name</td>
                    <td className={style.greencol}><img src={checkicon} alt="" /></td>
                    <td><img src={close} alt="" /></td>
                  </tr>
                  <tr>
                 <td className={style.featurestd}>The best timesheet system in town 🥳</td>
                 <td className={style.greencol1}><img src={checkicon} alt="" /></td>
                 <td><img src={close} alt="" /></td>
               </tr>
             </tbody>
           </table>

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