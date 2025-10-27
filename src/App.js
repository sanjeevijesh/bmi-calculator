import React, { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBMI] = useState(null);
  const [message, setMessage] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    if (height > 0 && weight > 0) {
      let bmiValue = (weight / ((height / 100) * (height / 100))).toFixed(1);
      setBMI(bmiValue);

      if (bmiValue < 18.5) setMessage("Underweight");
      else if (bmiValue >= 18.5 && bmiValue <= 24.9) setMessage("Normal Weight");
      else if (bmiValue >= 25 && bmiValue <= 29.9) setMessage("Overweight");
      else setMessage("Obesity");
    }
  };

  return (
    <div className="container">
      <h2>BMI Calculator</h2>
      <form onSubmit={calculateBMI}>
        <input
          type="number"
          placeholder="Enter Height in CM"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Weight in KG"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />

        <button type="submit">Calculate BMI</button>
      </form>

      {bmi && (
        <div className="result">
          <h3>Your BMI: {bmi}</h3>
          <p>Status: {message}</p>
        </div>
      )}
    </div>
  );
}

export default App;
