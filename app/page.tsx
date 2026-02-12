"use client";

import React, { useState } from 'react';

const TipCalculator = () => {
  const [bill, setBill] = useState<number>(0);
  const [tipPercentage, setTipPercentage] = useState<number>(0);
  const [tipTotal, setTipTotal] = useState<number>(0);
  const [billTotal, setBillTotal] = useState<number>(0);

  const handleCalculate = () => {
    const tip = (bill * tipPercentage) / 100;
    const total = bill + tip;
    
    setTipTotal(tip);
    setBillTotal(total);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-3xl">
        <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">Tip Calculator</h1>

        <div className="grid grid-cols-2 gap-12">
       
          <div className="space-y-8">
            <div>
              <label className="block text-4xl font-bold mb-3 text-black">bill</label>
              <input
                type="number"
                placeholder="100"
                className="w-full p-5 bg-yellow-400 text-3xl font-bold rounded-md focus:outline-none text-black placeholder-yellow-700"
                onChange={(e) => setBill(Number(e.target.value))}
              />
            </div>

            <div>
              <label className="block text-4xl font-bold mb-3 text-black">Tip</label>
              <button
                onClick={() => setTipPercentage(5)}
                className={`w-44 p-5 text-2xl font-bold rounded-md transition-all ${
                  tipPercentage === 5 
                  ? 'bg-blue-600 text-white border-4 border-blue-800' 
                  : 'bg-cyan-300 text-black hover:bg-cyan-400'
                }`}
              >
                5%
              </button>
            </div>

            <button
              onClick={handleCalculate}
              className="w-full p-5 bg-teal-300 text-3xl font-bold rounded-md hover:bg-teal-400 transition-colors mt-6 text-black border-b-4 border-teal-500 active:border-b-0"
            >
              Calculate
            </button>
          </div>

         
          <div className="space-y-10">
            <div className="flex flex-col gap-2">
              <span className="text-3xl font-bold text-black">Tip Total</span>
              <div className="w-full p-5 bg-pink-200 text-3xl font-bold text-center rounded-md min-h-[80px] flex items-center justify-center text-black border border-pink-300">
                {tipTotal > 0 ? tipTotal.toLocaleString() : "0"}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-3xl font-bold text-black">Bill Total</span>
              <div className="w-full p-8 bg-pink-200 text-3xl font-black text-center rounded-md min-h-[120px] flex items-center justify-center text-black border border-pink-300">
                {billTotal > 0 ? billTotal.toLocaleString() : "0"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipCalculator;