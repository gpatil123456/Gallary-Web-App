import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const PAGE_SIZE = 20;

export default function Home() {
  const [breeds, setBreeds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    axios
      .get("https://dog.ceo/api/breeds/list/all")
      .then(res => {
        setBreeds(Object.keys(res.data.message));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = breeds.filter(b =>
    b.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const visibleBreeds = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
   <div className="flex flex-col items-center justify-center p-3 sm:p-5">

  {/* Search Box Centered */}
  <div className="w-full flex justify-center mt-4 mb-6">
    <input
      type="text"
      className="
        w-full sm:w-2/3 md:w-1/2 lg:w-1/3
        border-2 border-gray-300
        ring-2 ring-blue-500 ring-offset-1
        p-3 rounded-lg
        focus:ring-blue-600 focus:border-blue-600
        placeholder-gray-400
        text-center
      "
      placeholder="Search breed..."
      value={search}
      onChange={e => {
        setSearch(e.target.value);
        setPage(1);
      }}
    />
  </div>

  {/* Loading */}
  {loading && (
    <div className="text-center text-gray-500 mt-8">
      Loading breeds...
    </div>
  )}

  {/* Grid of Breeds */}
  <div className="w-full">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8 justify-items-center">
      {visibleBreeds.map((b, i) => (
        <Link
          key={b}
          to={`/breed/${b}`}
          className="
            bg-white shadow-md rounded-lg p-3
            text-center capitalize
            hover:scale-105 transition
            hover:bg-blue-50
            min-h-[70px]
            flex items-center justify-center
          "
        >
          <div className="flex items-center gap-2">
            <span className="font-semibold">{(page - 1) * PAGE_SIZE + i + 1})</span>
            <span>{b}</span>
          </div>
        </Link>
      ))}
    </div>
  </div>

  {/* Pagination */}
  {!loading && filtered.length > 0 && (
    <div className="flex justify-center mt-8">
      <div className="flex items-center justify-center gap-3 flex-wrap">

        {/* Previous Button */}
        <button
          disabled={page === 1}
          onClick={() => setPage(p => p - 1)}
          className={`px-5 py-2 rounded-lg font-semibold transition ${page === 1
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          ⬅ Previous
        </button>

        {/* Page Info */}
        <span className="px-4 py-2 rounded-lg bg-gray-100 font-medium text-gray-700">
          {page} / {totalPages}
        </span>

        {/* Next Button */}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(p => p + 1)}
          className={`px-5 py-2 rounded-lg font-semibold transition ${page === totalPages
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          Next ➡
        </button>

      </div>
    </div>
  )}

  {/* Empty */}
  {!loading && filtered.length === 0 && (
    <div className="text-center text-red-500 mt-8">
      No breeds found
    </div>
  )}
</div>

  );
}
