import { useEffect, useState } from "react";
import axios from "axios";

export default function Likes() {
  const [likes, setLikes] = useState([]);

  const fetchLikes = () => {
    axios.get("http://localhost:8000/likes")
      .then(res => setLikes(res.data));
  };

  useEffect(() => {
    fetchLikes();
  }, []);

  const unlike = (url) => {
    axios.delete("http://localhost:8000/like", {
      params: { image_url: url }
    }).then(() => {
      fetchLikes(); // refresh list after delete
    });
  };

  return (
    <div className="p-4">
      <h1 className="text-xl mb-4">❤️ Liked Images</h1>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {likes.map(l => (
          <div key={l.id} className="relative">
            <img src={l.image_url} className="rounded" />

            <button
              onClick={() => unlike(l.image_url)}
              className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded"
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
