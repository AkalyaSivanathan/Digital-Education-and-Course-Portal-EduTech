import React from "react";
import Button from "../../Button/Button";
import Aboutimg from "../../../Assect/aboutsection.jpg";
export default function Homeaboutsec() {
  return (
    <section className="homeabout">
      <div className="aboutcontent">
        <h1>Innovative Solutions for Modern Businesses</h1>
        <p>
          We deliver high-quality services that help businesses grow and achieve
          their goals. Our team focuses on innovation, reliability, and customer
          satisfaction to provide exceptional results.
        </p>
        <div className="aboutlist">
          <ul>
            <li>
              <span>
                <i class="bi bi-check-lg"></i>
              </span>
              Delivering customized solutions tailored to business needs.
            </li>

            <li>
              <span>
                <i class="bi bi-check-lg"></i>
              </span>
              Ensuring quality, efficiency, and continuous improvement.
            </li>

            <li>
              <span>
                <i class="bi bi-check-lg"></i>
              </span>
              Providing dedicated support and long-term value to clients.s
            </li>
          </ul>
          <Button btnName={"Rear more...."} />
        </div>
      </div>
      <div className="aboutimg">
        <img src={Aboutimg} alt="about img" />
      </div>
    </section>
  );
}
