import { useState } from 'react';
function App() {
    const [num1,setNum1] = useState(0);
    const [num2,setNum2] = useState(0);
    const [sum,setSum] = useState(0);
    const [sub,setSub] = useState(0);

    const add =()=> {
      const a = parseFloat(num1)
      const b = parseFloat(num2)
      setSum(a+b)
    }

    const subt =()=> {
      const a = parseFloat(num1)
      const b = parseFloat(num2)
      setSub(a-b)
    }
return (
  <div>
    <h1>Addition of two numbers</h1>
    Enter Number : <input type="number" value={num1} onChange={(e)=>setNum1(e.target.value)}/> <br/>
    Enter number : <input type="number" value={num2} onChange={(e)=>setNum2(e.target.value)}/> <br/>
    <button onClick={add}>Addition</button>
    {sum !== null && <p>Sum = {sum}</p>}
    <button onClick={subt}>Subtraction</button>
    {sub !== null && <p>Sub = {sub}</p>}

  </div>
);
}
export default App;

