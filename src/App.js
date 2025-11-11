import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {

  const name = "Alex";
  const age = 20;
  const isStudent = true;

  const favoriteHobbies = ["Reading", "Hiking", "Coding"];

  const hobbyList = [];
  for (let i = 0; i < favoriteHobbies.length; i++) {
       hobbyList.push(<li key ={i}> {favoriteHobbies[i]} </li> );
 }

  const headingColor = "lightblue";

  function showEnthusiasm() {
    document.getElementById("message").innerText = "Hello from React! I love my hobbies!";
    document.getElementById("heading").style.backgroundColor = headingColor;
    console.log("Button clicked - enthusiasm shown!");
  }

  console.log("React app started");

  return (
    <div className="container mt-5 d-flex justify-content-center">
      <div className="card p-4 shadow-lg" style={{ width: "28rem" }}>
        <h1 id="heading" className="text-center mb-3 p-2">
          Personal Info
        </h1>

        <div className="card-body">
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Age:</strong> {age}
          </p>
          <p>
            <strong>Student:</strong> {isStudent.toString()}
          </p>

          <hr />

          <h5>My Hobbies (Using For Loop):</h5>
          <ul>{hobbyList}</ul>

          <h5>My Hobbies (Using map()):</h5>
          <ul>
           {favoriteHobbies.map((hobby, index) => {return <li key={index}>{hobby}</li>;})}
          </ul>

          <button className="btn btn-primary mt-3" onClick={showEnthusiasm}>Show Enthusiasm</button>

          <p id="message" className="mt-3 text-center text-muted">
            Click the button to see my enthusiasm!
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
