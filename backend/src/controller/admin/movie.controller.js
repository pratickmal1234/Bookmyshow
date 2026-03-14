import movieSchema from "../../model/admin/movieSchema.js";

export const addMovie = async (req, res) => {
  try {
    const {
      title,
      description,
      duration,
      language,
      genre,
      releaseDate
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded",
      });
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/svg+xml"];
    if (!allowedTypes.includes(req.file.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Invalid file type",
      });
    }

    // 🔥 IMPORTANT CHANGE
    const imageUrl = `/upload/${req.file.filename}`;

    const movie = await movieSchema.create({
      title,
      description,
      duration: Number(duration),
      language,
    //   genre: genre ? [genre] : [],
     genre: genre ? genre.split(",").map((g) => g.trim()) : [],

      releaseDate,
      poster: imageUrl
    });

    return res.status(201).json({
      success: true,
      message: "movie add successfully",
      movie,
    });

  } catch (err) {
    console.log("ADD MOVIE ERROR:", err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};



export const updateMovie = async (req, res) => {
    try {

        const movie = await movieSchema.findByIdAndUpdate(
            req.params.id,
            req.body,   // 🔥 allows updating any field
            {
                new: true,
                runValidators: true,
            }
        );

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Movie updated successfully ✅",
            movie,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



export const getAllMovies = async (req, res) => {
    try {

        const movies = await movieSchema.find().sort({ createdAt: -1 });

        if (movies.length > 0) {
            res.status(200).json({
                success: true,
                message: "movie find successfuly",
                count: movies.length,
                movies,
            })
        } else {
            res.status(400).json({
                success: true,
                message: "movie not find"
            })
        }


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

export const delMovie = async (req, res) => {
    try {
        const movie = await movieSchema.findByIdAndDelete(req.params.id);

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Movie deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};



