import React from "react";
import "./Header.css";
import Button from "../Button/Button";
import { Link } from "react-router-dom";
// import Logo from "../../../public/logimages";
export default function Header() {
  return (
    <header className="navbar">
      <div className="logo">
        {/* <img src={Logo} alt="logo img" /> */}
        <i class="bi bi-list"></i>
      </div>
      <div className="menus">
        <ul>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/about"}>About</Link>
          </li>
          <li>
            <Link to={"/course"}>Course</Link>
          </li>
          <li>
            <Link to={"/Contact"}>Contact</Link>
          </li>
        </ul>
      </div>

      <Button btnName={"Get start"} />
    </header>
  );
}
