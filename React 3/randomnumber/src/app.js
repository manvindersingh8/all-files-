import React from "react";
import NumContainer from "./components/numContainer";
import Buttons from "./components/btnControls";

import NumberList from "./components/numList";

const App = (props) => {
  return (
    <>
    <div className="card">
      <NumContainer />
      <Buttons />
      <NumberList />
      </div>
    </>
  );
};
export default App;
