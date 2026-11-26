import React from "react";
import Herosection from "./Herosection";
import Homeaboutsec from "./Homeaboutsec";
import Homecounting from "./Homecounting";
import Homeproduct from "./Homeproduct";
import Homecourse from "./Homecourse";
import Hometrainer from "./Hometrainer";
import Homecontact from "./Homecontact";
import AddProduct from "./AddProduct";

export default function Homepage() {
  return (
    <div>
      <Herosection />
      <Homeaboutsec />
      <Homecounting />
      <Homeproduct />
      <AddProduct />
      <Homecourse />
      <Hometrainer />
      <Homecontact />
    </div>
  );
}
