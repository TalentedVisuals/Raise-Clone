import React from "react";
import DesktopNav from "./DesktopNav.jsx";
import MobileNav from "./MobileNav.jsx";
import useMediaQuery from "./useMediaQuery.js";

export default function Navbar() {
 
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <>
      {isDesktop ? <DesktopNav /> : <MobileNav />}
    </>
  );
}
