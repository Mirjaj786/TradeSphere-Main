import React from "react";
import Flash from "../../Flash";
import OpenAccount from "../OpenAccount";
import Award from "./Award";
import Education from "./Education";
import Hero from "./Hero";
import Pricing from "./Pricing";
import Stats from "./Stats";
// import Menu from "../Menu";

export default function HomePage() {
  return (
    <>
      <Flash />
      {/* <Menu/> */}
      <Hero />
      <Award />
      <Stats />
      <Pricing />
      <Education />
      <OpenAccount />
    </>
  );
}
