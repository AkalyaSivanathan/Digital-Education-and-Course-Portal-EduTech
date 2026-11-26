import React from "react";
import Button from "../../Button/Button";
import { useState } from "react";

function Homecontact() {
  const [gdata, setGdata] = useState({
    cName: "",
    cEmail: "",
    cMobile: "",
    cPass: "",
  });
  // const [err, setErr] = useState();
  const [err, setErr] = useState({});
  function formChange(u) {
    setGdata({ ...gdata, [u.target.name]: u.target.value });
  }
  const formValidata = () => {
    let sampleErr = {};
    if (!gdata.cName) {
      sampleErr.cName = "please fill name data";
    } else if (!gdata.cName.trim()) {
      sampleErr.cName = "Please fill correct Name data";
    }
    if (!gdata.cEmail) {
      sampleErr.cEmail = "please fill email data";
    } else if (!gdata.cEmail.trim()) {
      sampleErr.cEmail = "Please fill correcct email data";
    }
    if (!gdata.cMobile) {
      sampleErr.cMobile = "please fill Mobile data";
    } else if (!gdata.cMobile.trim()) {
      sampleErr.cMobile = "Please fill correcct Mobile  data";
    }
    if (!gdata.cPass) {
      sampleErr.cPass = "please fill Password data";
    } else if (!gdata.cPass.trim()) {
      sampleErr.cPass = "Please fill correcct password data";
    }
    setErr(sampleErr);

    return Object.key(sampleErr).length === 0;
  };
  const formSubmit = (u) => {
    u.preventDefault();
    ///method1
    // if (!gdata.cName || !gdata.cMobile || !gdata.cEmail || !gdata.cPass) {
    //                                                          // alert("Please Enter your Data");
    //   setErr("Please Enter your Data");
    // } else {
    //   alert(" Form Submitted sucesfullty");
    //   console.log(gdata);
    //   setGdata({ cName: "", cMobile: "", cEmail: "", cPass: "" });
    // }
    if (formValidata()) {
      alert(" Form Submitted sucesfullty");
      console.log(gdata);
      setGdata({ cName: "", cMobile: "", cEmail: "", cPass: "" });
    }
  };
  return (
    <section className="homecontact">
      <div className="contactleft">
        <div className="contactinfo">
          <div className="infobox">
            <i className="bi bi-geo-alt-fill"></i>
          </div>
          <div className="info">
            <h3>Address</h3>
            <p>A108 Adam Street, New York, NY 535022</p>
          </div>
          <div className="infobox">
            <i className="bi bi-telephone-fill"></i>
          </div>
          <div className="info">
            <h3>Call const </h3>
            <p>0987654321</p>
          </div>
          <div className="infobox">
            <i className="bi bi-envelope-at-fill"></i>
          </div>
          <div className="info">
            <h3>Email Us</h3>
            <p>info@example.com</p>
          </div>
        </div>
      </div>
      <div className="contactright">
        <form onSubmit={formSubmit}>
          <h2>Get in touch....!</h2>
          <div className="feilds">
            <input
              type="text"
              name="cName"
              placeholder="Enter your Name"
              onChange={formChange}
              value={gdata.cName}
            />
            {err.cName && <p>{err.cName}</p>}
          </div>
          <div className="feilds">
            <input
              type="tel"
              name="cMobile"
              placeholder="Enter your Mobile number"
              onChange={formChange}
              value={gdata.cMobile}
            />
            {err.cMobile && <p>{err.cMobile}</p>}
          </div>
          <div className="feilds">
            <input
              type="email"
              name="cEmail"
              placeholder="Enter your email"
              onChange={formChange}
              value={gdata.cEmail}
            />
            {/* <p>Please enter the data</p> */}
            {err.cEmail && <p>{err.cEmail}</p>}
          </div>
          <div className="feilds">
            <input
              type="password"
              name="cPass"
              placeholder="Enter your password"
              onChange={formChange}
              value={gdata.cPass}
            />
            {/* <p>Please enter the data</p> */}
            {err.cPass && <p>{err.cPass}</p>}
          </div>
          <div className="feilds">
            <Button btnName={"Send Me"} />
          </div>
        </form>
      </div>
    </section>
  );
}
export default Homecontact;
