import axios from "axios";
import { useState } from "react";
import { FaBars, FaFilm } from "react-icons/fa";
import AdminSidebar from "../../components/AdminSidebar";
import { useDispatch } from "react-redux";
import { addMovie } from "../../components/features/adminSlice";
import ShowMovieList from "./ShowMovieList";
import toast from "react-hot-toast";

export default function AddMovies() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
  title: "",
  description: "",
  duration: "",
  language: "",
  genre: "",
  releaseDate: "",
  poster: "",
});

  const dispatch = useDispatch();


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();
  data.append("title", formData.title);
  data.append("description", formData.description);
  data.append("duration", formData.duration);
  data.append("language", formData.language);
  data.append("genre", formData.genre);
  data.append("releaseDate", formData.releaseDate);
  data.append("poster", formData.poster);

  const result = await dispatch(addMovie(data));

  if (result.meta.requestStatus === "fulfilled") {
    toast.success("Movie added successfully")

    setFormData({
      title: "",
      description: "",
      duration: "",
      language: "",
      genre: "",
      releaseDate: "",
      poster: "",
    });
  } else {
//  toast.error("Failed to add movie");
console.log(result);

 toast.error(result.payload.errors);

  }
};



  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Mobile Button */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-3 rounded-lg shadow"
      >
        <FaBars />
      </button>
      <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <AdminSidebar open={open} setOpen={setOpen} />

      {/* MAIN CONTENT */}
      <div className="flex-1 w-full p-5 md:p-10 lg:ml-64">

        {/* Page Title */}
        <div className="flex items-center gap-3 mb-8">
          <FaFilm className="text-indigo-600" size={28} />
          <h1 className="text-2xl md:text-3xl font-bold">
            Add New Movie
          </h1>
        </div>

        {/* FORM CARD */}
        <div className="
          bg-white
          rounded-2xl
          shadow-lg
          p-6 md:p-10
          max-w-4xl
        ">

          <form
            onSubmit={handleSubmit}
            className="grid gap-5 md:grid-cols-2"
          >

            {/* Full width */}
            <div className="md:col-span-2">
              <input
                type="text"
                name="title"
                placeholder="Movie Title"
                value={formData.title}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                required
              />
            </div>

            <div className="md:col-span-2">
              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                rows="4"
                required
              />
            </div>

            <input
              type="text"
              name="duration"
              placeholder="Duration (2h 30m)"
              value={formData.duration}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              required
            />

            <input
              type="text"
              name="language"
              placeholder="Language"
              value={formData.language}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <input
              type="text"
              name="genre"
              placeholder="Genre"
              value={formData.genre}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <input
              type="date"
              name="releaseDate"
              value={formData.releaseDate}
              onChange={handleChange}
              className="p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <div className="md:col-span-2">
              <input
                type="file"
                name="poster"
                accept="image/*"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    poster: e.target.files[0],
                  })
                }
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />

            </div>

            {/* Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="
                w-full
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                py-3
                rounded-lg
                font-semibold
                transition
                hover:scale-[1.02]
                "
              >
                Add Movie 
              </button>
            </div>

          </form>
        </div>
           <ShowMovieList />
      </div>
 

    </div></div>

  );
}
