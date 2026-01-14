function StudentCard({
  name,
  rollNumber,
  batch,
  favoriteLanguage,
  theme,
}) {
  const themeClasses =
    theme === "dark"
      ? "bg-gray-800 text-white"
      : "bg-white text-gray-800";

  return (
    <div
      className={`w-64 p-5 rounded-xl shadow-lg ${themeClasses}`}
    >
      <h2 className="text-xl font-semibold mb-2">
        Name: {name}
      </h2>
      <p>Roll No: {rollNumber}</p>
      <p>Batch: {batch}</p>
      <p>Favorite Language: {favoriteLanguage}</p>
    </div>
  );
}

export default StudentCard;
