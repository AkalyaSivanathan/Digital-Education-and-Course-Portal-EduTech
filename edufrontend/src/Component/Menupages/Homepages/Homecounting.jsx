import React from "react";

export default function Homecounting() {
  const countvalues = [
    {
      count: 1,
      countValue: 1232,
      countName: "Student",
    },
    {
      count: 2,
      countValue: 64,
      countName: "Courses",
    },
    {
      count: 3,
      countValue: 42,
      countName: "Events",
    },
    {
      count: 4,
      countValue: 24,
      countName: "Trainers",
    },
  ];
  return (
    <section className="homecounting">
      {countvalues.map((countsss) => (
        <div className="countingauto" key={countsss.count}>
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
