import React from "react";

const App = () => {
  let myheadLine; 
  const change = () => {
    myheadLine.innerText = "I am happy";
  };

  return (
    <div>
      <h1 ref={(el) => (myheadLine = el)}>Hello</h1>
      <button onClick={change}>Submit</button>
    </div>
  );
};

export default App;
