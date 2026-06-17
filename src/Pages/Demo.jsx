import SectionSeven from "../Components/SectionSeven";
import logo from "/Utilities/IMG/Raise_logo_2-removebg-preview.png";
import { NavLink } from "react-router";
import style from "../Components/Demo.module.css";
import waveline from "/Utilities/ICONS/wave top.svg";
import check from "/Utilities/ICONS/check icon.svg";
import BookingCalendar from "../Components/BookingCalendar";
import Man from "/Utilities/IMG/GUY_WALKER_0100.png";
import { useState } from "react";
import SectionFour from "../Components/SectionFour";
import FAQ from "../Components/Faq";

export default function Demo() {

    const [activeIndex, setActiveIndex] = useState(0);
      const [openIndex, setOpenIndex] = useState(0);
    
      const desktopSections = [
        {
          icon: "/Utilities/ICONS/funding icon.svg",
          text: "Placement funding",
          img: "/Utilities/IMG/Cash flow image.png",
          desc: "With our bank partners, we find the best funding to pay 100% of your invoices",
          button: "SHOW ME THE MONEY",
          
        },
        {
          icon: "/Utilities/ICONS/timesheets icon.svg",
          text: "Candidate onboarding",
          img: "/Utilities/IMG/onboarding img.png",
          desc: "Candidates can onboard, sign their contract and submit timesheets in just a few clicks",
          button: "I WANT THIS 😍",
        },
        {
          icon: "/Utilities/ICONS/graph icon.svg",
          text: "Full back office",
          img: "/Utilities/IMG/Full-backoffice img.png",
          desc: "We’ll act as an extension of your business, chasing invoices and supporting with admin",
          button: "SOUNDS GREAT",
        },
        {
          icon: "/Utilities/ICONS/support icon.svg",
          text: "Dedicated support",
          img: "/Utilities/IMG/Dedicated-support img.png",
          desc: "Our customer support team is on hand to help you at every stage",
          button: "SIGN ME UP",
        },
      ];
    
        const mobileSections = [
        {
          icon: "/Utilities/ICONS/funding icon.svg",
          text: "Cashflow",
          img: "/Utilities/IMG/Cash flow image.png",
          desc: "With our bank partners, we find the best funding to pay 100% of your invoices",
          button: "SHOW ME THE MONEY",
        },
        {
          icon: "/Utilities/ICONS/timesheets icon.svg",
          text: "Onboarding",
          img: "/Utilities/IMG/onboarding img.png",
          desc: "Workers can onboard, sign their contracts and submit timesheets in a few clicks",
          button: "I WANT THIS",
        },
        {
          icon: "/Utilities/ICONS/graph icon.svg",
          text: "Back Office",
          img: "/Utilities/IMG/Full-backoffice img.png",
          desc: "We’ll act as an extension of your business, chasing invoices and supporting with admin",
          button: "SOUNDS GREAT",
        },
        {
          icon: "/Utilities/ICONS/support icon.svg",
          text: "Support",
          img: "/Utilities/IMG/Dedicated-support img.png",
          desc: "Our customer support team is on hand to help you at every stage",
          button: "SIGN ME UP",
        },
      ];
    
      const toggleDropdown = (index) => {
        setOpenIndex(openIndex === index ? null : index);
      };

    return(
        <>
        <section className={style.firstSection}>
          <div><NavLink to="/"><img src={logo} alt="" className={style.logo} /></NavLink></div>
          <div className={style.firstSectionMainDiv}>
            <div className={style.subdiv1}>
             <div className={style.subdivs1}>
                <h4 className={style.firstSectionh4}>GROW YOUR  BUSINESS, ON YOUR TERMS</h4>
                <h1 className={style.firstSectionh1}>Let<span className="raleway ralewayWhite">'</span>s talk...</h1>
                <p>
                  <span className="desktopText pit">Book some with the team, and find out <br />how we can help manage and fund your <br /> entire contract book</span>
                  <span className="mobileText pit">Book some with the team, and find <br /> out how we can help manage and <br /> fund your entire contract book</span>
                  </p>
             </div>
             <div className={style.subdivs2}>
                <div><img src={waveline} alt="" className={style.waveline}/></div>
                <div className={style.checklist}>
                    <div><img src={check} alt="" /></div>
                    <p>Access 100<span className="raleway ralewayWhite">%</span> of your weekly invoice</p>
                </div>
                <div className={style.checklist}>
                    <div><img src={check} alt="" /></div>
                    <p>No set<span className="raleway ralewayWhite">-</span>up fees, no hidden costs and no minimum tie<span className="raleway ralewayWhite">-</span>in</p>
                </div>
                <div className={style.checklist}>
                    <div><img src={check} alt="" /></div>
                    <p>Manage contracts, timesheets, invoices, and payments</p>
                </div>
                <div className={style.checklist}>
                    <div><img src={check} alt="" /></div>
                    <p>Bad debt protection included</p>
                </div>
                <div className={style.checklist}>
                    <div><img src={check} alt="" /></div>
                    <p>Get funding in less than 2<span className="raleway ralewayWhite">4</span> hours</p>
                </div>
                <div><img src={waveline} alt="" className={style.waveline}/></div>
             </div>
            </div>
            <div className={style.calendar}>
                <BookingCalendar />
            </div>
          </div>
        </section>
        <section className={style.secondSection}>
           <div className={style.mancontainer}>
            <img src={Man} alt="" className={style.man} />
           </div>
           <div className={style.secondSectiondiv}>
            <p><span className="desktopText">“Raise has been there to support our exponential growth... I<span className="raleway">'</span>ve never found myself without a strategic partner to support our requirements.”</span>
            <span className="mobileText">“Raise has <br />been there to <br />support our <br />exponential <br /> growth... I<span className="raleway">'</span>ve <br /> never found <br />myself <br /> without a <br />strategic <br />partner to <br /> support our <br /> requirements.”</span>
            </p>
            <h4>GUY WALKER, <br />
             STRATEGIC DIRECTOR, DOVETAIL <span className="raleway">&</span> SLATE</h4>
             <div><button className="btn quote-btn">FIND OUT MORE</button></div>
           </div>
        </section>
        <section className="third-section desktopSection">
      
      <div className="left-tabs">
        {desktopSections.map((section, index) => (
          <div key={index}>
            
            {index === 0 && (
              <img
                src="/Utilities/ICONS/tab line.svg"
                alt="tabline"
                className={`tabline ${activeIndex === index ? "active" : ""}`}
              />
            )}

           
            <div
              className={`icons-div ${
                activeIndex === index ? "active" : "inactive"
              }`}
              onClick={() => setActiveIndex(index)}
            >
              <img src={section.icon} alt={section.text} className="icon" />
              <span className="icons-div-text">{section.text}</span>
              <img
                src="/Utilities/ICONS/arrow forward.svg"
                alt="arrow forward"
                className={`arrow ${activeIndex === index ? "show" : "hide"}`}
              />
            </div>

            
            {index !== desktopSections.length - 1 && (
              <img
                src="/Utilities/ICONS/tab line.svg"
                alt="tabline"
                className={`tabline ${
                  activeIndex === index || activeIndex === index + 1
                    ? "active"
                    : ""
                }`}
              />
            )}

            
            {index === desktopSections.length - 1 && (
              <img
                src="/Utilities/ICONS/tab line.svg"
                alt="tabline"
                className={`tabline ${activeIndex === index ? "active" : ""}`}
              />
            )}
          </div>
        ))}
      </div>

      
      <div className="right-content">
        <img
          src={desktopSections[activeIndex].img}
          alt={desktopSections[activeIndex].text}
          className="cashflow-img"
        />
        <p className="cashflow-text">{desktopSections[activeIndex].desc}</p>
        <button className="btn quote-btn perfect-btn">
          {desktopSections[activeIndex].button}
        </button>
        <img src="/Utilities/ICONS/arrow top.svg" alt="arrow top" className="arrow-top-icon"  />
      </div>
    </section>
     <section className="mobileSection thirdsectionMobile">
        {mobileSections.map((section, index) => (
          <div key={index}>
            <img
              src="/Utilities/ICONS/tab line.svg"
              alt="tabline"
              className="tabline"
            />

            <div className="icons-div" onClick={() => toggleDropdown(index)}>
              <img src={section.icon} alt={section.text} className="icon" />
              <span className="icons-div-text">{section.text}</span>
              <img
                src="/Utilities/ICONS/chevron right.svg"
                alt="arrow forward"
                className={`chevron ${openIndex === index ? "rotated" : ""}`}
              />
            </div>

            <div
              className={`imgContainerdropdown ${
                openIndex === index ? "open" : ""
              }`}
            >
              <div>
                <img
                  src={section.img}
                  alt={section.text}
                  className="cashflow-img"
                />
              </div>
              <p>{section.desc}</p>
              <div className="special-div">
                <button className="btn quote-btn">{section.button}</button>
                <img
                  src="/Utilities/ICONS/arrow top.svg"
                  alt="arrow top"
                  className="specialArrow"
                />
              </div>
            </div>
          </div>
        ))}
      </section>
        <div className={style.section4}><SectionFour /></div>
        <section className={style.faqsection}>
           <h4 className={style.h44}>FAQS</h4>
           <p className={style.faqsectionp1}>Your questions, answered</p>
           <div className={style.faqcontainer}>
           <FAQ />
           </div>
           <div className={style.button}>
            <button className="btn quote-btn">GOT MORE QUESTIONS?</button>
           </div>
        </section>
        <SectionSeven />
        </>
    )

}