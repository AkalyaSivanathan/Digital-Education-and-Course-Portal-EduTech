import React from "react";
import "./Homepage.css";
import Button from "../../Button/Button";

export default function Herosection() {
  return (
    <div>
      <section className="hero">
        <div className="herocontent">
          <h1>AKALYA SIVANATHAN</h1>
          <p>I am Full stack Developer</p>
          <Button btnName={"Read more"} />
        </div>
      </section>
    </div>
  );
}
