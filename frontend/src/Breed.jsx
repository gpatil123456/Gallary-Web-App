import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

const PAGE_SIZE = 10;

export default function Breed() {
  const { name } = useParams();
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setImages([]);
    setPage(1);

    axios
      .get(`https://dog.ceo/api/breed/${name}/images`)
      .then(res => {
        setImages(res.data.message);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    axios.post(`http://localhost:8000/viewed?breed=${name}`);
  }, [name]);

  const visibleImages = images.slice(0, page * PAGE_SIZE);

  const like = (url) => {
    axios.post("http://localhost:8000/like", {
      breed: name,
      image_url: url
    });
    alert("Liked");
  };

  const share = (url) => {
    if (navigator.share) navigator.share({ url });
    else {
      navigator.clipboard.writeText(url);
      alert("Link copied");
    }
  };

  return (
    <div className=" bg-gray-50 px-3 sm:px-6 lg:px-10 py-4">

      {/* Title */}
      <h1 className="text-xl sm:text-2xl font-semibold capitalize mb-4">
        {name}
      </h1>

      {/* Loading */}
      {loading && (
        <div className="text-center text-gray-500 py-10">
          Loading images...
        </div>
      )}

      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {visibleImages.map((img, i) => (
          <div key={i} className="bg-white rounded-xl shadow p-2">
            <img
              src={img}
              alt={name}
              className="w-full h-48 object-cover rounded"
            />

            <div className="flex justify-between mt-2 text-lg">
              <button
                onClick={() => like(img)}
                className="hover:scale-110 transition"
              >
                ❤️
              </button>

              <button
                onClick={() => share(img)}
                className="hover:scale-110 transition"
              >
                🔗
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      {!loading && visibleImages.length < images.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setPage(p => p + 1)}
            className="px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
