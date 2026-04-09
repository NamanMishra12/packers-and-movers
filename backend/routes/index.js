import express from "express";
import {
  createLead,
  getLeads,
  saveRateQuery,
  getRateQueries,
  changeLeadStatus,
} from "../controllers/leadController.js";

const router = express.Router();

// ✅ Lead APIs
router.post("/leads", createLead);
router.get("/leads", getLeads);
router.post("/rate-query", saveRateQuery);
router.get("/rate-queries", getRateQueries);
router.put("/leads/:id/status", changeLeadStatus);

export default router;