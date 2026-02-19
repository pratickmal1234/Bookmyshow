import movieSchema from "../../model/admin/movieSchema.js";
import screenSchema from "../../model/admin/screenSchema.js";
import showSchema from "../../model/admin/showSchema.js";
import theatreSchema from "../../model/admin/theatreSchema.js";



export const addShow = async (req, res) => {
  try {
    const {
      movieId,
      theatreId,
      screenId,
      showTime,
      price
    } = req.body

    const movie = await movieSchema.findById(movieId);
    if (!movie) {
      return res.status(404).json({ message: "Movie not found" });
    }
    const theater = await theatreSchema.findById(theatreId);
    if (!theater) {
      return res.status(404).json({ message: "theater not found" });
    }
    const screen = await screenSchema.findById(screenId);
    if (!screen) {
      return res.status(404).json({ message: "screen not found" });
    }


    const show = await showSchema.create({
      movieId,
      theatreId,
      screenId,
      showTime,
      price
    })

    if (show) {
      return res.status(201).json({
        success: true,
        message: "show added successfuly",
        show,
      })
    } else {
      return res.status(400).json({
        success: false,
        message: "show not added successfuly"
      })
    }


    // res.status(201).json(show);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }

}


export const getShow = async (req, res) => {
  try {
    const show = await showSchema.find()
      .populate("movieId", "title duration language poster")
      .populate("theatreId", "name location")
      .populate("screenId", "name");

    if (show.length > 0) {
      return res.status(200).json({
        success: true,
        message: "show fetch successfully",
        show
      })
    } else {
      return res.status(400).json({
        success: false,
        message: "show not fetch successfully"
      })
    }

    // res.json(show);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const getSingleShow = async (req, res) => {
  const show = await showSchema
    .findById(req.params.id)
    .populate("movieId")
    .populate("theatreId")
    .populate("screenId");

  res.json({ show });
};


export const updateShow = async (req, res) => {
  try {
    const { movieId, theatreId, screenId, showTime, price } = req.body;

    const show = await showSchema.findByIdAndUpdate(
      req.params.id,
      {
        movieId,
        theatreId,
        screenId,
        showTime,
        price
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!show) {
      return res.status(404).json({
        success: false,
        message: "Show not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Show updated successfully ✅",
      show
    });

  } catch (error) {
    console.log("UPDATE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};





export const DeleteShow = async (req, res) => {
  try {

    const show = await showSchema.findByIdAndDelete(req.params.id);

    if (!show) {
      return res.status(404).json({
        success: false,
        message: "Show not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Show deleted successfully ✅"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const getShows = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const search = req.query.search || "";
    const sortField = req.query.sort || "showTime";
    const sortOrder = req.query.order === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    /* 🔎 Step 1: Find Movies by Name */
    const movies = await movieSchema.find({
      title: { $regex: search, $options: "i" },
    }).select("_id");

    const movieIds = movies.map((movie) => movie._id);

    /* 🔥 Step 2: Filter Shows by Movie ID */
    const filter = search ? { movieId: { $in: movieIds } } : {};

    const shows = await showSchema.find(filter)
      .populate("movieId")
      .populate("theatreId")
      .populate("screenId")
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit);

    const total = await showSchema.countDocuments(filter);

    res.status(200).json({
      success: true,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalShows: total,
      data: shows,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
