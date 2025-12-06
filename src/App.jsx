
import React, { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";

const App = () => {
     const [num, setNum] = useState(12);
     const [type, setType] = useState("linear");
     const [gradients, setGradients] = useState([]);

  const getHexColorCode = () => {
    const rgb = 255 * 255 * 255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padEnd(6, "0");
    return `#${colorHex}`;
  };

  const generateGradient = () => {
      const colors = [];

    for (let i = 0; i < num; i++) {
      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`;

      if (type === "linear") {
        colors.push({
          gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
          css: `background: linear-gradient(${degreeString}, ${color1}, ${color2});`,
          tailwind: `bg-[linear-gradient(${degreeString},${color1},${color2})]`,
        });
      } else {
        colors.push({
          gradient: `radial-gradient(circle, ${color1}, ${color2})`,
          css: `background: radial-gradient(circle, ${color1}, ${color2});`,
          tailwind: `bg-[radial-gradient(circle,${color1},${color2})]`,
        });
      }
    }

    setGradients(colors);
  };

  const onCopy = (code) => {
    navigator.clipboard.writeText(code);
    toast.success("Copied!", { position: "top-center" });
  };

  useEffect(() => {
    generateGradient();
  }, [num, type]);

  return (
    <div className="min-h-screen bg-[#f7f8fc] py-12">
      <div className="w-10/12 mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between">
          <h1 className="text-3xl font-bold">🎨 Gradient Generator</h1>

          <div className="flex gap-4">
            <input
              value={num}
              placeholder="12"
              className="border border-slate-300 bg-white rounded-lg w-[100px] p-2"
              onChange={(e) => setNum(Number(e.target.value))}
            />

            <select
              value={type}
              className="border border-slate-300 bg-white rounded-lg w-[100px] p-2"
              onChange={(e) => setType(e.target.value)}
            >
              <option value="linear">Linear</option>
              <option value="radial">Radial</option>
            </select>

            <button
              className="px-10 py-2 bg-blue-600 text-white rounded-lg font-medium"
              onClick={generateGradient}
            >
              Generate
            </button>
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-4 gap-6">
          {gradients.map((item, index) => (
            <div
              key={index}
              className="h-[180px] rounded-2xl shadow-md relative overflow-hidden"
              style={{
                background: item.gradient,
              }}
            >
              {/* Tailwind & CSS buttons bottom-left */}
              <div className="absolute bottom-3 left-3 flex gap-2">
                
                <button
                  onClick={() => onCopy(item.tailwind)}
                  className="bg-white text-gray-600 text-xs font-medium px-3 py-1 rounded-full shadow hover:bg-gray-100"
                >
                  Tailwind
                </button>

                <button
                  onClick={() => onCopy(item.css)}
                  className="bg-white text-gray-600 text-xs font-medium px-3 py-1 rounded-full shadow hover:bg-gray-100"
                >
                  CSS
                </button>

              </div>
            </div>
          ))}
        </div>
      </div>

      <ToastContainer />
    </div>
  );
};

export default App;
