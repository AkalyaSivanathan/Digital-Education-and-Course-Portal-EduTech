import React from "react";
import "./Homepage.css";

function AddProduct() {
  const courses = [
    {
      icon: "bi-eye",
      title: "Lorem Ipsum",
      color: "#ffb21f",
    },
    {
      icon: "bi-infinity",
      title: "Dolor Sitema",
      color: "#526dff",
    },
    {
      icon: "bi-mortarboard",
      title: "Sed perspiciatis",
      color: "#f90069",
    },
    {
      icon: "bi-hexagon",
      title: "Magni Dolores",
      color: "#e452ff",
    },
    {
      icon: "bi-shuffle",
      title: "Nemo Enim",
      color: "#439eff",
    },
    {
      icon: "bi-star",
      title: "Eiusmod Tempor",
      color: "#ff9b67",
    },
    {
      icon: "bi-diamond",
      title: "Midela Teren",
      color: "#00d9d0",
    },
    {
      icon: "bi-camera-video",
      title: "Pira Neve",
      color: "#4030ff",
    },
    {
      icon: "bi-command",
      title: "Dirada Pack",
      color: "#c99b43",
    },
    {
      icon: "bi-dribbble",
      title: "Moton Ideal",
      color: "#d00071",
    },
    {
      icon: "bi-activity",
      title: "Verdo Park",
      color: "#ff4d20",
    },
    {
      icon: "bi-brightness-high",
      title: "Flavor Nivelanda",
      color: "#18d84d",
    },
  ];

  return (
    <section className="course-section">
      <div className="container">
        {courses.map((course, index) => (
          <div className="course-box" key={index}>
            <i
              className={`bi ${course.icon} course-icon`}
              style={{ color: course.color }}
            ></i>

            <h3>{course.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AddProduct;
