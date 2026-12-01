import { Router } from "express";
import {
  welcomeMessageController,
  getAllInternscontroller,
  addInternDataController,
  updateInternDataController,
  deleteInternDataController,
} from "../controllers/intern.controller.js";
const router = Router();

router.get("/", welcomeMessageController);
router.get("/interns", getAllInternscontroller);
router.post("/interns", addInternDataController);
router.patch("/interns/:id", updateInternDataController);
router.delete("/interns/:id", deleteInternDataController);

export default router;
