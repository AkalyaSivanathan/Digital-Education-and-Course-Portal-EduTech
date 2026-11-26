import React from "react";
import Header from "./Component/Header/Header";
import Footer from "./Component/Footer/Footer";
import Aboutsection from "./Component/Menupages/Aboutpages/Aboutsection";
import Homepage from "./Component/Menupages/Homepages/Homepage";
import Course from "./Component/Menupages/Coursepages/Course";
// import Homeaboutsec from "./Component/Menupages/Homepages/Homeaboutsec";
// import Homeproduct from "./Component/Menupages/Homepages/Homeproduct";
// import Homecourse from "./Component/Menupages/Homepages/Homeproduct";
// import Hometrainer from "./Component/Menupages/Homepages/Hometrainer";

import { Routes, Route } from "react-router-dom";

import Contact from "./Component/Menupages/Contactpages/Contact";

export default function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutsection />} />
        <Route path="/course" element={<Course />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {/* <Homepage /> */}

      {/* <Homeaboutsec />
      <Homeproduct />
      <Homecourse />
      <Hometrainer /> */}
      {/* <Aboutsection />
      <Course />
      <Contact /> */}
      <Footer />
    </div>
  );
}

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
