import React, { useState } from "react";

// Book Type
type Book = {
  key: string;
  cover_i?: number;
  title?: string;
  author_name?: string[];
  first_publish_year?: number;
};

function App() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const searchBooks = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);
    setBooks([]);

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          searchTerm
        )}`
      );
      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }
      const data = await response.json();
      setBooks((data.docs as Book[]).slice(0, 20));
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 to-indigo-200 flex">
      {/* Sidebar with filters (placeholder, can expand later) */}
      <aside className="hidden md:flex flex-col w-56 bg-white/80 shadow-lg rounded-r-3xl p-6">
        <h2 className="text-lg font-bold mb-6 text-indigo-700">Filters</h2>
        <ul className="space-y-4">
          <li>
            <label className="block font-medium text-gray-500">Genre</label>
            <input
              type="text"
              className="w-full mt-1 rounded border-gray-300 px-2 py-1 focus:outline-indigo-300"
            />
          </li>
          <li>
            <label className="block font-medium text-gray-500">Author</label>
            <input
              type="text"
              className="w-full mt-1 rounded border-gray-300 px-2 py-1 focus:outline-indigo-300"
            />
          </li>
          <li>
            <label className="block font-medium text-gray-500">Year</label>
            <input
              type="number"
              className="w-full mt-1 rounded border-gray-300 px-2 py-1 focus:outline-indigo-300"
            />
          </li>
        </ul>
      </aside>

      <div className="flex-1 px-2 py-6 md:px-16">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 md:mb-0 tracking-tight select-none">
            <span role="img" aria-label="Book">
              📚
            </span>{" "}
            Book Finder Dashboard
          </h1>
          <form onSubmit={searchBooks} className="flex gap-2 items-center">
            <input
              type="text"
              className="border-2 border-indigo-300 rounded-l-2xl px-4 py-2 w-64 text-lg font-semibold focus:outline-none focus:border-indigo-500"
              placeholder="Search titles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-r-2xl font-bold flex items-center gap-1"
            >
              <span role="img" aria-label="Search">
                🔍
              </span>{" "}
              Search
            </button>
          </form>
        </header>

        {loading && (
          <p className="text-xl text-center text-indigo-500">Loading...</p>
        )}
        {error && <p className="text-center text-red-600">{error}</p>}
        {!loading && !error && books.length === 0 && (
          <p className="text-center text-gray-400">
            No results found. Try a different title.
          </p>
        )}

        {/* Modern card grid for results */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-5">
          {books.map((book) => (
            <div
              key={book.key}
              className="bg-white/90 shadow-xl rounded-3xl overflow-hidden hover:scale-105 transition-transform duration-300 border-b-8 border-indigo-300 flex flex-col"
            >
              {book.cover_i ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
                  alt={`${book.title} cover`}
                  className="h-56 w-full object-cover"
                />
              ) : (
                <div className="h-56 w-full flex items-center justify-center bg-gray-200 text-gray-500">
                  No Cover Image
                </div>
              )}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <h2 className="text-2xl font-bold text-indigo-700 mb-2">
                  {book.title}
                </h2>
                <p className="text-md mb-1">
                  <span className="font-semibold text-gray-700">
                    Author(s):
                  </span>{" "}
                  {(book.author_name || ["Unknown"]).join(", ")}
                </p>
                <p className="text-md mb-1">
                  <span className="font-semibold text-gray-700">
                    First Published:
                  </span>{" "}
                  {book.first_publish_year || "N/A"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
