import screenSchema from "../../model/admin/screenSchema.js";

export const addScreen = async (req, res) => {
  try {
    const { theatreId, name, totalSeats } = req.body;

    const screen = await screenSchema.create({
      theatreId,
      name,
      totalSeats
    });

    if (screen) {
      return res.status(201).json({
        success: true,
        message: "screen added successfully",
        screen
      })
    } else {
      return res.status(400).json({
        success: false,
        message: "screen not added successfully"
      })
    }

    // res.status(201).json(screen);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }

};

export const getScreen = async (req, res) => {
  try {
    const screens = await screenSchema.find()
      .populate("theatreId", "name location");

    if (screens.length > 0) {
      return res.status(200).json({
        success: true,
        message: "screen fetch successfully",
        count: screens.length,
        screens
      })
    } else {
      return res.status(400).json({
        success: false,
        message: "screen not fetch successfully"
      })
    }
    // res.status(200).json(screens);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
};

export const DeleteScreen = async (req, res) => {
  try {
    const { id } = req.params

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "id is not found"
      })
    }

    const screen = await screenSchema.findByIdAndDelete(id)

    if (screen) {
      return res.status(200).json({
        success: true,
        message: "screen deleted successfuly",
        screen
      })
    } else {
      return res.status(404).json({
        success: false,
        message: "screen is not deleted"
      })
    }

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const updateScreen = async (req, res) => {
  try {

    const screen = await screenSchema.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!screen) {
      return res.status(404).json({
        success: false,
        message: "Screen not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Screen updated successfully ✅",
      screen
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// export const UpdateScreen = async (req, res) => {
//   try {
//     const { id } = req.params
//     const { name, totalSeats } = req.body
//     const screen = await screenSchema.findById(id)
//     screen.name = name
//     screen.totalSeats = totalSeats
//     await screen.save()

//     if (screen) {
//       return res.status(200).json({
//         success: true,
//         message: "screen updated successfully",
//         screen
//       })
//     } else {
//       return res.status(400).json({
//         success: false,
//         message: "screen not updated"
//       })
//     }
//   } catch (error) {
//     return res.status(500).json({
//       success: false,
//       message: error.message
//     })
//   }
// }