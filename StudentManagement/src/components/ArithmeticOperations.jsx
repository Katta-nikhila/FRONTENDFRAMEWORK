import {useState} from 'react'

const ArithmeticOperation = () => {
    const[a,setA] = useState("");
    const[b,setB] = useState("");
    const [result,setResult] = useState(null);
    const add = () => setResult(Number(a) + Number(b));
     const subtract = () => setResult(Number(a) - Number(b));
      const multiply = () => setResult(Number(a) * Number(b));
      const divide = () =>{
        if(Number(b) == 0){
            setResult("cannot divide with zero");
        }else{
            setResult(Number(a)/Number(b));
        }
      }
  return (
    <div>
       <h1>ArithmeticOperation</h1>
       <input
        type = "number"
       placeholder = "enter first number"
       value = {a}
       onChange={(e) => setA(e.target.value)}
        />
        <br /><br />
        <input
        type = "number"
       placeholder = "enter second number"
       value = {b}
       onChange={(e) => setB(e.target.value)}
        />
         <br /><br />
         <button onClick={add}>Add</button>
         <button onClick={subtract}>Subtract</button>
         <button onClick={multiply}>Multiply</button>
         <button onClick={divide}>Divide</button>
         <h3>Result: {result}</h3>
        </div>
       
  )
}

export default ArithmeticOperation
