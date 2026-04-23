import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [theme, setTheme] = useState("purple");

  // ---------- BASIC ----------
  const decToBin = () => setResult(parseInt(input).toString(2));
  const binToDec = () => setResult(parseInt(input, 2));
  const decToOct = () => setResult(parseInt(input).toString(8));

  // ---------- ASCII ----------
  const asciiToBinary = () => {
    setResult(input.split("").map(c => c.charCodeAt(0).toString(2)).join(" "));
  };

  // ---------- GRAY ----------
  const binaryToGray = () => {
    let g = input[0];
    for (let i = 1; i < input.length; i++) g += input[i - 1] ^ input[i];
    setResult(g);
  };

  const grayToBinary = () => {
    let b = input[0];
    for (let i = 1; i < input.length; i++) b += b[i - 1] ^ input[i];
    setResult(b);
  };

  const decimalToGray = () => {
    let bin = parseInt(input).toString(2);
    let g = bin[0];
    for (let i = 1; i < bin.length; i++) g += bin[i - 1] ^ bin[i];
    setResult(g);
  };

  const grayToDecimal = () => {
    let b = input[0];
    for (let i = 1; i < input.length; i++) b += b[i - 1] ^ input[i];
    setResult(parseInt(b, 2));
  };

  // ---------- BCD ----------
  const decToBCD = () => {
    setResult(input.split("").map(d => parseInt(d).toString(2).padStart(4,"0")).join(" "));
  };

  const bcdToDec = () => {
    setResult(input.split(" ").map(b => parseInt(b,2)).join(""));
  };

  const bcdAddition = () => {
    let [a, b] = input.split(",");
    let sum = parseInt(a) + parseInt(b);
    setResult(sum.toString().split("").map(d => parseInt(d).toString(2).padStart(4,"0")).join(" "));
  };

  // ---------- EXCESS-3 ----------
  const decToExcess3 = () => {
    setResult(input.split("").map(d => (parseInt(d)+3).toString(2).padStart(4,"0")).join(" "));
  };

  const excess3ToDec = () => {
    setResult(input.split(" ").map(b => parseInt(b,2)-3).join(""));
  };

  const bcdToExcess3 = () => {
    setResult(input.split(" ").map(b => (parseInt(b,2)+3).toString(2).padStart(4,"0")).join(" "));
  };

  const excess3ToBCD = () => {
    setResult(input.split(" ").map(b => (parseInt(b,2)-3).toString(2).padStart(4,"0")).join(" "));
  };

  // ---------- FRACTIONS ----------
  const fracAdd = () => {
    let [a, b] = input.split(",");
    let [n1, d1] = a.split("/").map(Number);
    let [n2, d2] = b.split("/").map(Number);
    let num = n1*d2 + n2*d1;
    let den = d1*d2;
    setResult(`${num}/${den}`);
  };

  // ---------- FACTORIAL ----------
  const factorial = () => {
    let n = parseInt(input);
    let res = 1;
    for (let i=1;i<=n;i++) res*=i;
    setResult(res);
  };

  const fact = (n) => n<=1 ? 1 : n*fact(n-1);

  const nCr = () => {
    let [n,r]=input.split(",").map(Number);
    setResult(fact(n)/(fact(r)*fact(n-r)));
  };

  const nPr = () => {
    let [n,r]=input.split(",").map(Number);
    setResult(fact(n)/fact(n-r));
  };

  // ---------- LOGIC ----------
  const binaryAND = () => {
    let [a,b]=input.split(",");
    let res="";
    for(let i=0;i<a.length;i++) res+= (a[i]==="1" && b[i]==="1")?"1":"0";
    setResult(res);
  };

  const binaryOR = () => {
    let [a,b]=input.split(",");
    let res="";
    for(let i=0;i<a.length;i++) res+= (a[i]==="1" || b[i]==="1")?"1":"0";
    setResult(res);
  };

  const binaryXOR = () => {
    let [a,b]=input.split(",");
    let res="";
    for(let i=0;i<a.length;i++) res+= (a[i]===b[i])?"0":"1";
    setResult(res);
  };

  const onesComp = () => {
    setResult([...input].map(x=>x==="1"?"0":"1").join(""));
  };

  const twosComp = () => {
    let one=[...input].map(x=>x==="1"?"0":"1").join("");
    setResult((parseInt(one,2)+1).toString(2));
  };

  const evenParity = () => {
    let ones=[...input].filter(x=>x==="1").length;
    setResult(input+(ones%2===0?"0":"1"));
  };

  const oddParity = () => {
    let ones=[...input].filter(x=>x==="1").length;
    setResult(input+(ones%2===0?"1":"0"));
  };

  // ---------- UI CARDS ----------
  const cards = [
    { icon: "🟣", name: "ODD PARITY", fn: oddParity },
    { icon: "🔵", name: "EVEN PARITY", fn: evenParity },

    { icon: "🧮", name: "DEC → GRAY", fn: decimalToGray },
    { icon: "🔢", name: "GRAY → DEC", fn: grayToDecimal },

    { icon: "⚡", name: "BIN → GRAY", fn: binaryToGray },
    { icon: "🔁", name: "GRAY → BIN", fn: grayToBinary },

    { icon: "🔤", name: "ASCII → BIN", fn: asciiToBinary },
    { icon: "💻", name: "DEC → BIN", fn: decToBin },
    { icon: "📊", name: "DEC → OCT", fn: decToOct },

    { icon: "📦", name: "DEC → BCD", fn: decToBCD },
    { icon: "📥", name: "BCD → DEC", fn: bcdToDec },
    { icon: "➕", name: "BCD ADD", fn: bcdAddition },

    { icon: "🔄", name: "BCD → XS-3", fn: bcdToExcess3 },
    { icon: "📈", name: "DEC → XS-3", fn: decToExcess3 },
    { icon: "📉", name: "XS-3 → DEC", fn: excess3ToDec },
    { icon: "🔀", name: "XS-3 → BCD", fn: excess3ToBCD },

    { icon: "➗", name: "FRAC ADD", fn: fracAdd },
    { icon: "❗", name: "FACTORIAL", fn: factorial },
    { icon: "📐", name: "nCr", fn: nCr },
    { icon: "📏", name: "nPr", fn: nPr },

    { icon: "🔗", name: "AND", fn: binaryAND },
    { icon: "🔘", name: "OR", fn: binaryOR },
    { icon: "❌", name: "XOR", fn: binaryXOR },
    { icon: "🔁", name: "1's COMP", fn: onesComp },
    { icon: "⚙️", name: "2's COMP", fn: twosComp },
  ];

  return (
    <div className={`container ${theme}`}>
      <h1>✨ Advanced Calculator</h1>
      <p className="author">By Sahithya Reddy</p>

      {/* THEME SWITCH */}
      <div className="theme-switch">
        <button onClick={() => setTheme("purple")}>🟣</button>
        <button onClick={() => setTheme("green")}>🟢</button>
        <button onClick={() => setTheme("red")}>🔴</button>
        <button onClick={() => setTheme("gold")}>🟡</button>
      </div>

      <input
        placeholder="Example: 1010,1100 or 1/2,3/4"
        value={input}
        onChange={(e)=>setInput(e.target.value)}
      />

      <div className="card-grid">
        {cards.map((c,i)=>(
          <div key={i} className="card" onClick={c.fn}>
            <div className="icon">{c.icon}</div>
            <p>{c.name}</p>
            <span>Tap →</span>
          </div>
        ))}
      </div>

      <div className="result-box">
        <h2>Result</h2>
        <p>{result}</p>
        <span className="college">Marwadi University</span>
      </div>

      <footer>
        <p>Developed by M Sahithya  Reddy</p>
        <p> MARWADI UNIVERSITY . ALL RIGHTS ARE RESERVED.</p>
      </footer>
    </div>
  );
}