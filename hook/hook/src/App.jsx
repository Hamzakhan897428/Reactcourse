import { useCallback, useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(0);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
const passwordRef=useRef(null)
  const PasswordGeneater = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) {
      str += "0123456789";
    }

    if (charAllowed) {
      str += "!@#$%^&*()_+{}[]/.,<>@!";
    }

    // ✅ FIX loop
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);
const clipboardbutton=useCallback(()=>{
  passwordRef.current?.select()
  passwordRef.current?.setSelectionRange(0,3)
window.navigator.clipboard.writeText(password)
},[password])
 useEffect(()=>{
  PasswordGeneater()
 },[PasswordGeneater,length,numberAllowed,charAllowed
  
 ])
  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-4 my-8 text-orange-500 bg-gray-700">
      
      <h1 className="text-4xl text-center text-white mb-4">
        Password Generator
      </h1>

      {/* Input + Button */}
      <div className="flex shadow rounded-lg overflow-hidden border border-gray-500 mb-4">
        <input
          type="text"
          value={password}
          readOnly
          placeholder="Password"
          className="w-full px-3 py-2 outline-none text-black"
          ref={passwordRef}
        />

        <button onClick={clipboardbutton} className="outline-none text-white bg-blue-600 px-4 py-2 hover:bg-blue-700">
          copy
        </button>
      </div>

      {/* Range Slider */}
      <div className="flex text-sm gap-x-2 items-center">
        <input
          type="range"
          min={4}
          max={80}
          value={length}
          onChange={(e)=>{setLength(e.target.value)}}
          className="cursor-pointer w-full"
        />

        <label className=" whitespace-nowrap">
          Length: {length}
        </label>
      </div>
      <div className="flex items-center gap-x-1">
        <input
        type="checkbox"
        defaultChecked={numberAllowed}
        onChange={()=>{
          setNumberAllowed((prev)=>!prev)
        }}/>
      </div>
      <label htmlFor="number">Number:{numberAllowed}</label>
<div className="flex items-center gap-x-1">
        <input
        type="checkbox"
        defaultChecked={charAllowed}
        onChange={()=>{
          setCharAllowed((prev)=>!prev)
        }}/>
        <label htmlFor="char">Character:{charAllowed}</label>
      </div>
    </div>
    
  );
}

export default App;