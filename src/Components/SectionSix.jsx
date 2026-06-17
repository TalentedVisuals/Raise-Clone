import { useState, useRef, useEffect } from "react";

export default function SectionSix() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef(null);

  const slides = [
    {
      img: "/Utilities/IMG/raise man 2.png",
      desktop: (
        <>
          <span className="raleway">"</span>The team have really been <br />
          exceptional throughout and <br />the communication my team <br />and
          with all our 3rd parties, it <br />has been exactly what we <br />
          need.<span className="raleway">"</span>
        </>
      ),
      mobile: (
        <>
          <span className="raleway">"</span>The team have really been <br />exceptional{" "}
          throughout and <br />the communication my 
          team <br />and with all our 3rd parties, it <br />has
          been exactly what we  <br />need.<span className="raleway">"</span>
        </>
      ),
      author: "JOE SEABRIGHT, GS SOLUTIONS",
    },
    {
      img: "/Utilities/IMG/raise man 1.png",
      desktop: (
        <>
          <span className="raleway">"</span>Raise has been pivotal to <br />
          our growth as a business. <br />
          They have been a constant <br />
          support and a god send, We <br /> can<span className="raleway">'</span>
          t recommend them <br />
          enough<span className="raleway">"</span>
        </>
      ),
      mobile: (
        <>
          <span className="raleway">"</span>Raise has been pivotal to our  <br />growth
          as a business. They <br /> have been a constant
          support <br /> and a god send, We can
          <span className="raleway">'</span>t <br />
          recommend them enough<span className="raleway">"</span>
        </>
      ),
      author: "PATRICK WAITES, COLTECH",
    },
  ];

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  // Mobile swipe
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    let startX = 0;
    const handleTouchStart = (e) => (startX = e.touches[0].clientX);
    const handleTouchEnd = (e) => {
      const endX = e.changedTouches[0].clientX;
      if (startX - endX > 50) goToNext();
      if (endX - startX > 50) goToPrev();
    };

    slider.addEventListener("touchstart", handleTouchStart);
    slider.addEventListener("touchend", handleTouchEnd);

    return () => {
      slider.removeEventListener("touchstart", handleTouchStart);
      slider.removeEventListener("touchend", handleTouchEnd);
    };
  }, []);

  return (
    <section className="sixth-section">
      
      <div className="sixth-section-first-div">
        <h3 className="sixth-section-main-text">SUCCESS STORIES</h3>
        <h3 className="sixth-section-h3">
          Lovely bunch, <br />
          our customers
        </h3>
        <button className="btn quote-btn find">FIND OUT MORE</button>
      </div>

      
      <div className="sixth-section-main-div">
        <div className="sixth-section-sub-div" ref={sliderRef}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className="sixth-section-sub-divs"
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
                transition: "transform 0.5s ease",
              }}
            >
              <img src={slide.img} alt="" className="sixth-section-img" />
              <p className="sixth-section-sub-text">
                <span className="desktopText">{slide.desktop}</span>
                <span className="mobileText">{slide.mobile}</span>
              </p>
              <h4 className="sixth-section-h4">{slide.author}</h4>
            </div>
          ))}
        </div>

        {/* Slider + Buttons */}
        <div className="sixth-section-sub-div2">
          {/* Slider indicator */}
          <div className="slider-container">
            <div className="slider-track">
              <div
                className="slider-fill"
                style={{
                  width: `${100 / slides.length}%`, // fixed block size
                  transform: `translateX(${activeIndex * 100}%)`,
                  transition: "transform 0.4s ease",
                }}
              ></div>
            </div>
          </div>

          {/* Buttons (desktop only) */}
          <div className="round-btn-div">
            <button className="round-btn" onClick={goToPrev}>
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button className="round-btn" onClick={goToNext}>
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
