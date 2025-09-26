import { useState } from "react";

export default function SearchFilter({ setSearch }) {
  const [input, setInput] = useState("");

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      setSearch(input); // only trigger search on Enter key
    }
  };

  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search products..."
        value={input}
        onChange={(e) => setInput(e.target.value)} // updates local input state
        onKeyDown={handleKeyDown} // triggers search only on Enter
        className="border p-2 w-full rounded"
      />
    </div>
  );
}
