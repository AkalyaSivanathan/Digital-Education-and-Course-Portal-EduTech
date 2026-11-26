import React from "react";
import { useState } from "react";

export default function Course() {
  const [cdata, setcdata] = useState({
    uname: "",
    umobile: "",
    uemail: "",
    umess: "",
  });
  const [err, seterr] = useState({});
  function formChange(u) {
    setcdata({ ...cdata, [u.target.name]: u.target.value });
  }
  const formVail = () => {
    let sampleErr = {};
    if (!cdata.uname) {
      sampleErr.uname = "please fill the data";
    } else if (!cdata.uname) {
      sampleErr.uname = "Please fill the correct Name data";
    }
    const mobilePattern = /^\d{10}$/;
    if (!cdata.umobile) {
      sampleErr.uname = "please fill the data";
    } else if (mobilePattern.test(!cdata.umobile.trim())) {
      sampleErr = "please fill the correct dataa";
    }
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!cdata.uemail) {
      sampleErr = "please fill the data";
    } else if (emailPattern.test(!cdata.uemail.trim())) {
      sampleErr = "please fill the correct data";
    }
    if (!cdata.umess) {
      sampleErr = "please fill the data";
    } else if (!cdata.umess.trim()) {
      sampleErr = "please fill the correct data";
    }
    seterr(sampleErr);
    return Object.key(sampleErr).length === 0;
  };
  if (formVail()) {
    alert("form Submitedd sucessfully");
    console.log(cdata);
    setcdata({ uname: "", umobile: "", uemail: "", umess: "" });
  }

  const formSubmit = (u) => u.preventDefult();
  return (
    <div className="contactsection">
      <form onSubmit={formSubmit}>
        <h2> heyyy</h2>
        <div className="feilds">
          <input
            type="text"
            name="uname"
            placeholder="enter your number"
            onChange={formChange}
            value={cdata.uname}
          />
          {err.uname && <p>{err.uname}</p>}
        </div>
        <div className="feilds">
          <input
            type="tel"
            name="umobile"
            placeholder="Enter your the number"
            onChange={formChange}
            value={cdata.umobile}
          />
          {err.umobile && <p>{err.umobile}</p>}
        </div>
        <div className="feilds">
          <input
            type="email"
            name="uemail"
            placeholder="enter your email"
            onChange={formChange}
            value={cdata.uemail}
          />

          {err.uemail && <p>{err.uemail}</p>}
        </div>
        <div className="feilds">
          <input
            type="Message"
            name="umess"
            placholder="Enter the your mess"
            onChange={formChange}
            value={cdata.umess}
          />
          {err.umess && <p>{err.cmess}</p>}
        </div>
        <div className="feilds">
          <button type="submit"> Submit</button>
        </div>
      </form>
    </div>
  );
}
