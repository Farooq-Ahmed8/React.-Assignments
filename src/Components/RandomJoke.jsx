import { useState, useEffect } from "react";

function RandomJoke() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch a joke
  const fetchJoke = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch("https://official-joke-api.appspot.com/random_joke");
      if (!response.ok) {
        throw new Error("Failed to fetch joke");
      }
      const data = await response.json();
      setJoke(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch a joke on component mount
  useEffect(() => {
    fetchJoke();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Random Joke Generator</h1>

      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md text-center">
        {loading && <p className="text-gray-700 text-lg">Loading joke...</p>}
        {error && <p className="text-red-600 font-bold">Error: {error}</p>}
        {joke && (
          <div>
            <p className="text-lg mb-2 font-semibold">{joke.setup}</p>
            <p className="text-gray-700 mb-4">{joke.punchline}</p>
          </div>
        )}

        <button
          onClick={fetchJoke}
          className="mt-4 w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded transition"
        >
          Get Another Joke
        </button>
      </div>
    </div>
  );
}

export default RandomJoke;
