import theatreSchema from "../../model/admin/theatreSchema.js";

export const addTheatre = async (req, res) => {
    try {
        const { name, location, totalScreen } = req.body;

        const theatre = await theatreSchema.create({
            name,
            location,
            totalScreen
        });
        if (theatre) {
            return res.status(201).json({
                success: true,
                message: "theater created successfully",
                theatre,
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "theater not created successfully",

            });
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,

        });
    }


    // res.status(201).json(theatre);
};

export const getTheatre = async (req, res) => {
    try {
        const theatre = await theatreSchema.find()

        if (theatre) {
            return res.status(200).json({
                success: true,
                message: "theater fetch successfully",
                theatre,
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "theater not fetch successfully",

            });
        }
        // res.json(theatre);
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,

        });
    }
}

export const DeleteTheater = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "theater id is not  found",

            });
        }
        const theater = await theatreSchema.findByIdAndDelete(id)

        if (theater) {
            return res.status(200).json({
                success: true,
                message: "theater deleted successfully",
                theater,
            });
        } else {
            return res.status(400).json({
                success: false,
                message: "theater not deleted successfully",

            });
        }

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,

        });
    }
}

export const updateTheatre = async (req, res) => {
    try {

        const theatre = await theatreSchema.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true,
            }
        );

        if (!theatre) {
            return res.status(404).json({
                success: false,
                message: "Theatre not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Theatre updated successfully ✅",
            theatre,
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};


// export const UpdateTheater = async (req, res) => {
//     try {
//         const { id } = req.params
//         const { name, location, totalScreen } = req.body
//         const theater = await theatreSchema.findById(id)
//         theater.name = name
//         theater.location = location
//         theater.totalScreen = totalScreen
//         await theater.save()
//         if (theater) {
//             return res.status(200).json({
//                 success: true,
//                 message: "theater updated successfully",
//                 theater

//             });
//         } else {
//             return res.status(400).json({
//                 success: false,
//                 message: "theater is not updated successfuly",

//             });
//         }

//     } catch (error) {
//         return res.status(500).json({
//             success: false,
//             message: error.message,

//         });
//     }
// }