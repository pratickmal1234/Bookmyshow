import express from "express"
import { addMovie, delMovie, getAllMovies, updateMovie } from "../controller/admin/movie.controller.js"
import { addTheatre, DeleteTheater, getTheatre, updateTheatre } from "../controller/admin/theatre.controller.js"
import { addScreen, DeleteScreen, getScreen, updateScreen } from "../controller/admin/screen.controller.js"
import { addShow, DeleteShow, getShow, updateShow } from "../controller/admin/show.controller.js"
import { adminLoginSchema, validateAdmin } from "../Validation/adminValidation.js"
import { loginAdmin, logoutAdmin, registerAdmin } from "../controller/admin/adminControllers.js"
import { verifyAdmin } from "../middleware/verifyAdmin.js"
import { getAllBookings } from "../controller/user/booking.controller.js"
import { getAllPayments } from "../controller/user/paymentController.js"
import { upload } from "../controller/multarControrller.js"
import { movieSchemaValidation, validateMovie } from "../Validation/movieValidation.js"
import { theatreSchemaValidation, validateTheatre } from "../Validation/theatreValidation.js"
import { screenSchemaValidation, validateScreen } from "../Validation/screenValidation.js"
import { showSchemaValidation, validateShow } from "../Validation/showValidation.js"
const router = express.Router()

router.post("/register", registerAdmin)
router.post("/login", validateAdmin(adminLoginSchema), loginAdmin);
router.post("/logout", verifyAdmin, logoutAdmin);

router.post("/addMovie",upload.single("poster"),validateMovie(movieSchemaValidation), verifyAdmin, addMovie)
router.get("/getMovie", getAllMovies)
router.put("/updateMovie/:id", verifyAdmin, updateMovie)
router.delete("/delMovie/:id", verifyAdmin, delMovie)

router.post("/addTheatre",validateTheatre(theatreSchemaValidation) , verifyAdmin,addTheatre)
router.get("/getTheatre", getTheatre)
router.put("/updateTheater/:id", verifyAdmin, updateTheatre)
router.delete("/delTheater/:id", verifyAdmin, DeleteTheater)

router.post("/addScreen",validateScreen(screenSchemaValidation) ,verifyAdmin, addScreen)
router.get("/getScreen", getScreen);
router.put("/updateScreen/:id", verifyAdmin, updateScreen)
router.delete("/delScreen/:id", verifyAdmin, DeleteScreen)

router.post("/addShow",validateShow(showSchemaValidation) ,verifyAdmin, addShow)
router.get("/getShow", getShow)
router.put("/updateShow/:id", verifyAdmin, updateShow)
router.delete("/delShow/:id", verifyAdmin, DeleteShow)


router.get("/allBookings", verifyAdmin, getAllBookings);

router.get("/allPayments", verifyAdmin, getAllPayments);







export default router