import success from "/Utilities/IMG/Raise-Product.png";
import SectionSeven from "../Components/SectionSeven.jsx";
import secondImg from "/Utilities/IMG/CHRLIFESCIENCES.png";
import thumbnail from "/Utilities/IMG/thumb-1.jpg";
import style from "../Components/SuccessStories.module.css";

export default function SuccessStories() {
  return (
    <>
    <section className= {style.firstSection}>
      <div className="suc-first">
        <h3>SUCCESS STORIES</h3>
        <h1><span className="desktopText">Fuelling the next <br />generation of recruiters</span>
        <span className="mobileText">Fuelling the next <br />generation of <br />recruiters</span></h1>
        <p><span className="desktopText">We could tell you how great Raise is. Or we could let our <br />customers tell you how we’ve helped them do the <br />unimaginable.</span>
        <span className="mobileText">We could tell you how great Raise is. <br /> Or we could let our customers tell you <br />how we’ve helped them do the <br />unimaginable.</span></p>
        <div><button className="btn quote-btn">LET<span className="raleway ralewayWhite">'</span>S GO</button></div>
      </div>
      <div>
        <img src={success} alt="" className={style.firstSectionImg} />
      </div>
    </section>
    <section className= {style.secondSection}>
      <div className={style.whiteDiv}>
        <div><img src= {secondImg} alt="" className={style.secondImg} /></div>
        <div className="suc-second">
          <h3>SPOTLIGHT: CHR LIFE SCIENCES</h3>
          <h1>Building a long term <br />partnership for growth</h1>
          <div><button className="btn quote-btn">READ STORY</button></div>
        </div>
      </div>
      <div className={style.tranpDiv}>
        <div className="suc-second blue">
          <h3>SPOTLIGHT: COLTECH GLOBAL</h3>
          <h1>Powering a new generation of outcome based recruitment providers</h1>
          <div><button className="btn quote-btn">READ STORY</button></div>
        </div>
        <div>
          <img src={thumbnail} alt="" className= {style.thumbnail} />
        </div>
      </div>
    </section>
    <SectionSeven />
    </>
  );
}
