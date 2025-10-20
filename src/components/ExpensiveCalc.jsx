import React, { useState, useMemo } from "react";

const ExpensiveCalc = () => {
  const [number, setNumber] = useState(1);
  const [toggle, setToggle] = useState(false);

  // Simulate an expensive calculation
  const expensiveFactorial = (n) => {
    console.log("Calculating factorial...");
    let result = 1;
    for (let i = 1; i <= n; i++) {
      // Artificial delay
      for (let j = 0; j < 100000000; j++) {}
      result *= i;
    }
    return result;
  };

  // useMemo to memoize factorial result
  const factorial = useMemo(() => expensiveFactorial(number), [number]);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-blue-600">Expensive Calculation</h2>

      <div className="mb-4">
        <label className="block font-semibold mb-1">Enter a number:</label>
        <input
          type="number"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value))}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="mb-4">
        <p className="text-gray-700">
          Factorial: <span className="font-bold">{factorial}</span>
        </p>
      </div>

      <button
        onClick={() => setToggle(!toggle)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md"
      >
        Toggle State
      </button>

      <p className="mt-2 text-gray-500">
        Toggle state: <span className="font-semibold">{toggle.toString()}</span>
      </p>
    </div>
  );
};

export default ExpensiveCalc;
