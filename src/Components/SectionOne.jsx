import { NavLink } from "react-router";
import styles from "./SectionOne.module.css"
import man from "/Utilities/IMG/raise man 3.png";

export default function SectionOne() {
  return (
    <section className={styles.firstSection}>
      <div className={styles.firstDiv}>
        <h1 className={styles.firstSectionHeaderText}>
          <span className={styles.desktopText}>
            The operating system <br /> for the worlds best <br />         recruitment agencies
          </span>

          <span className={styles.mobileText}>
            The operating <br/> system for the <br /> worlds best <br/>         recruitment <br/> agencies
          </span>
        </h1>

        <p className={styles.firstSectionParagraphText}>
          <span className={styles.desktopText}>We empower contract recruiters to achieve more with recruitment <br />
          funding and back office technology. </span>
          <span className={styles.mobileText}>We empower contract recruiters to <br /> achieve more with recruitment 
          funding <br /> and back office technology. </span>
        </p>
       <NavLink to="/quote"> <div><button className={styles.mobileButton}>GET STARTED TODAY</button></div></NavLink>
      </div>
      <div className= {styles.imgDiv}>
        <img src={man} alt="Man" className={styles.firstSectionImg} />
      </div>
    </section>
  );
}
