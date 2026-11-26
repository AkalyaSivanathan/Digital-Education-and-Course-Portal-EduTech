import React from "react";
import "./Footer.css";
export default function Footer() {
  return (
    <div className="footerbox">
      <h3>Mentor</h3>
      <ul>
        <li>A108 Adam Street</li>
        <li>New York, NY 535022</li>
        <li>
          <strong>Phone:</strong> +1 5589 55488 55
        </li>
        <li>
          {" "}
          <strong>Email:</strong> info@example.com
        </li>
      </ul>
      <div clasName="footericon">
        <i class="bi bi-facebook"></i>
        <i class="bi bi-geo-alt-fill"></i>
        <i class="bi bi-telephone-fill"></i>
        <i class="bi bi-envelope-fill"></i>
      </div>
    </div>
  );
}
