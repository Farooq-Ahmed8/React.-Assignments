import { useState } from "react";

function EmojiCounter() {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => count > 0 && setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">😀 Emoji Counter Game</h1>

      <h2 className="text-6xl mb-6">😀 {count}</h2>

      <div className="flex gap-4 mb-6">
        <button
          onClick={increase}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Increase
        </button>
        <button
          onClick={decrease}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
        >
          Decrease
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>

      {count === 10 && (
        <p className="text-green-600 font-bold text-xl animate-pulse">
          🎉 You reached 10!
        </p>
      )}
    </div>
  );
}

export default EmojiCounter;
