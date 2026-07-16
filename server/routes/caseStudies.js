import express from "express";
import { getCaseStudies, createCaseStudy } from "../controllers/caseStudyController.js";

const router = express.Router();

router.get("/", getCaseStudies);
router.post("/", createCaseStudy);

export default router;
