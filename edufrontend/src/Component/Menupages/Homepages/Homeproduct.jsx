import React from "react";

export default function Homeproduct() {
  const countvalues = [
    {
      count: 1,
      countValue: "Why Choose Our Services?",
      countName:
        "We are committed to delivering high-quality solutions that help businesses grow and succeed. Our team focuses on innovation, reliability, and customer satisfaction to ensure the best experience for every client.",
    },
    {
      count: 2,
      countValue: "Reliable and Professional Solutions",
      countName:
        "We provide dependable services tailored to your needs. Our experienced team ensures every project is completed with precision, efficiency, and attention to detail.",
    },
    {
      count: 3,
      countValue: "Customer-Focused Approach",
      countName:
        "Your success is our priority. We work closely with clients to understand their goals and deliver solutions that create real value and long-term results.",
    },
    {
      count: 4,
      countValue: "Innovation and Quality",
      countName:
        "By combining modern technology with industry best practices, we deliver high-quality products and services that help you stay ahead of the competition.",
    },
  ];
  return (
    <section className="homeproduuct">
      {countvalues.map((countsss) => (
        <div className="productauto" key={countsss.count}>
          <h2>{countsss.countValue}</h2>
          <p>{countsss.countName}</p>
        </div>
      ))}
      {/* <div className="countingbox">
          <h2>1232</h2>
          <p>Students</p>
        </div> */}
    </section>
  );
}
