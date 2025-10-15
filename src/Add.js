import React, { useState } from "react";

function AddTwoNumbers() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");


  const handleCalculate = () => {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    setSum(a + b);
  };

  return (
    <div>
      <h2>Add Two Numbers</h2>
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        placeholder="First number"
      />
      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        placeholder="Second number"
      />
      <button onClick={handleCalculate}>Calculate Sum</button>
      {sum !== null && <p>Sum = {sum}</p>}
    </div>
  );
}

export default AddTwoNumbers;
