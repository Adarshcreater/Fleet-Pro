import { useState } from "react";

export default function LocationInput({ placeholder, onSelect }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const searchLocation = async (value) => {
    setQuery(value);

    if (value.length < 3) {
      setResults([]);
      return;
    }

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${value}`
    );
    const data = await res.json();
    setResults(data);
  };

  return (
    <div className="relative w-full">
      <input
        value={query}
        onChange={(e) => searchLocation(e.target.value)}
        placeholder={placeholder}
        className="
            w-full
            p-4
            rounded-2xl
            bg-[#1F2937]
            text-white
            placeholder-gray-400
            border
            border-gray-700
            outline-none
          "
      />

      {/* Suggestions */}
      {results.length > 0 && (
        <div
          className="
            absolute
            w-full
            bg-[#111827]
            border
            border-gray-700
            rounded-2xl
            shadow-2xl
            max-h-64
            overflow-y-auto
            z-50
            mt-2
          "
        >
          {results.map((place, index) => (
            <div
              key={index}
              onClick={() => {
                setQuery(place.display_name);
                onSelect(place.display_name);
                setResults([]);
              }}
              className="
                p-3
                text-white
                hover:bg-[#1F2937]
                cursor-pointer
                text-sm
                border-b
                border-gray-800
              "
            >
              {place.display_name}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}