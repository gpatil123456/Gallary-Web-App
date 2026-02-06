import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./Home";
import Breed from "./Breed";
import Likes from "./Likes";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <BrowserRouter>
      <nav className="bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-4 h-16 flex justify-between items-center">
          <h1 className="text-lg font-bold">🐶 Dog Explorer</h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            <Link to="/" className="px-3 py-2 rounded hover:bg-red-700">Home</Link>
            <Link to="/breed/husky" className="px-3 py-2 rounded hover:bg-red-700">Breed</Link>
            <Link to="/likes" className="px-3 py-2 rounded hover:bg-red-700">Likes</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden px-3 py-2 rounded hover:bg-red-700"
            onClick={() => setOpen(!open)}
          >
            {open ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`${open ? "flex" : "hidden"} md:hidden flex-col gap-2 px-4 pb-4`}>
          <Link to="/" className="px-3 py-2 rounded hover:bg-red-700" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/breed/husky" className="px-3 py-2 rounded hover:bg-red-700" onClick={() => setOpen(false)}>Breed</Link>
          <Link to="/likes" className="px-3 py-2 rounded hover:bg-red-700" onClick={() => setOpen(false)}>Likes</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/breed/:name" element={<Breed />} />
        <Route path="/likes" element={<Likes />} />
      </Routes>
    </BrowserRouter>
  );
}
