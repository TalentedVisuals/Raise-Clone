import { useState, useRef, useEffect } from "react";
import style from "./Slider.module.css";

export default function Slider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sliderRef = useRef(null);

  const slides = [
    {
      img: "/Utilities/IMG/Raise-get-started.png",
      title: "Get off the ground",
      desc: "Almost 10,000 new recruitment businesses launch in the UK every year. We help them to take off with funding.",
      button: "LEARN MORE",
    },
    {
      img: "/Utilities/IMG/Raise-boost-your-growth.png",
      title: "Boost your growth",
      desc: "As you increase the number of contractors you place, we’ll support you at every stage of your journey.",
      button: "LEARN MORE",
    },
    {
      img: "/Utilities/IMG/Raise-we-do-the-rest.png",
      title: "Let us do the rest",
      desc: "We act as a seamless extension to your business, providing a hassle-free experience for contractors.",
      button: "LEARN MORE",
    },
  ];

  const goToPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  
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
    <section className={style.sixthsection}>
      <div className={style.sixthsectionfirstdiv}>
        <h4 className={style.sixthsectionmaintext}>USE CASES</h4>
        <h1 className={style.sixthsectionh1}>Here to raise the recruiters of tomorrow</h1>
      </div>

      <div className={style.sixthsectionmaindiv}>
        <div className={style.sixthsectionsubdiv} ref={sliderRef}>
          {slides.map((slide, index) => (
            <div
              key={index}
              className={style.sixthsectionsubdivs}
              style={{
                transform: `translateX(-${activeIndex * 100}%)`,
                transition: "transform 0.5s ease",
              }}
            >
              <img src={slide.img} alt="" className={style.sixthsectionimg} />
              <div className={style.goat}><h2 className={style.sixthsectiontitle}>{slide.title}</h2>
              <p className={style.sixthsectiondesc}>{slide.desc}</p>
              <div><button className="btn quote-btn">{slide.button}</button></div></div>
            </div>
          ))}
        </div>

        
        <div className={style.sixthsectionsubdiv2}>
         
          <div className={style.slidercontainer}>
            <div className={style.slidertrack}>
              <div
                className={style.sliderfill}
                style={{
                  width: `${100 / slides.length}%`,
                  transform: `translateX(${activeIndex * 100}%)`,
                  transition: "transform 0.4s ease",
                }}
              ></div>
            </div>
          </div>

          {/* Prev / Next */}
          <div className={style.roundbtndiv}>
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
