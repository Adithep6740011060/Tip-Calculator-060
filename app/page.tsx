"use client";
import React, { useState } from 'react';
import Display from './Display';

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
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 text-black">
      <div className="bg-white p-10 rounded-xl shadow-lg w-full max-w-3xl">
        <h1 className="text-4xl font-bold text-blue-700 text-center mb-10">Tip Calculator</h1>

        <div className="grid grid-cols-2 gap-12">
        
          <div className="space-y-8">
            <div>
              <label className="block text-4xl font-bold mb-3">bill</label>
              <input
                type="number"
                className="w-full p-5 bg-yellow-400 text-3xl font-bold rounded-md focus:outline-none"
                onChange={(e) => setBill(Number(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-4xl font-bold mb-3">Tip</label>
              <button
                onClick={() => setTipPercentage(5)}
                className={`w-44 p-5 text-2xl font-bold rounded-md ${tipPercentage === 5 ? 'bg-blue-600 text-white' : 'bg-cyan-300'}`}
              >
                5%
              </button>
            </div>
            <button onClick={handleCalculate} className="w-full p-5 bg-teal-300 text-3xl font-bold rounded-md">
              Calculate
            </button>
          </div>

          
          <div className="space-y-10">
            <Display label="Tip Total" amount={tipTotal} />
            <Display label="Bill Total" amount={billTotal} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipCalculator;