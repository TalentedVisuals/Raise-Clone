import { useState } from "react";

export default function SectionThree() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openIndex, setOpenIndex] = useState(0);

  const desktopSections = [
    {
      icon: "/Utilities/ICONS/funding icon.svg",
      text: "Funding",
      img: "/Utilities/IMG/Cash flow image.png",
      desc: "We’ll act as an extension of your business, manage your collections and supporting with all the admin ❤️",
      button: "THIS SOUNDS PERFECT",
    },
    {
      icon: "/Utilities/ICONS/timesheets icon.svg",
      text: "Timesheets",
      img: "/Utilities/IMG/onboarding img.png",
      desc: "Workers can onboard, sign their contracts and submit timesheets in a few clicks",
      button: "I WANT THIS",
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

  return (
    <><section className="third-section desktopSection">
      {/* ===== Left side (tabs) ===== */}
      <div className="left-tabs">
        {desktopSections.map((section, index) => (
          <div key={index}>
            {/* Top tabline only for first */}
            {index === 0 && (
              <img
                src="/Utilities/ICONS/tab line.svg"
                alt="tabline"
                className={`tabline ${activeIndex === index ? "active" : ""}`}
              />
            )}

            {/* Clickable icon div */}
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

            {/* Bottom tabline for all except last */}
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

            {/* Bottom tabline for the very last */}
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

      {/* ===== Right side (content) ===== */}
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
      </>
  );
}
