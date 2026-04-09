import { insertLead, fetchLeads, fetchRateQueries } from "../services/leadService.js";

// ✅ Create Lead
export const createLead = async (req, res) => {
  try {
    const {
      name,
      phone,
      email,
      from_location,
      to_location,
      message,
      from_page
    } = req.body;

    // 🔴 Basic Validation
  if (!name || !phone) {
  return res.status(400).json({
    success: false,
    message: "Name and Phone are required",
  });
}

    // 📱 Phone validation (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number",
      });
    }

    const result = await insertLead({
      name,
      phone,
      email,
      from_location,
      to_location,
      message,
      from_page
    });

    return res.status(201).json({
      success: true,
      message: "Lead created successfully",
      leadId: result.insertId,
    });
  } catch (error) {
    console.error("Create Lead Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ✅ Get All Leads
export const getLeads = async (req, res) => {
  try {
    const leads = await fetchLeads();

    return res.status(200).json({
      success: true,
      data: leads,
    });
  } catch (error) {
    console.error("Fetch Leads Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


import { insertRateQuery } from "../services/leadService.js";

export const saveRateQuery = async (req, res) => {
  try {
    const { from_location, to_location, estimated_price } = req.body;

    if (!from_location || !to_location) {
      return res.status(400).json({
        success: false,
        message: "Locations are required",
      });
    }

    await insertRateQuery({ from_location, to_location, estimated_price });

    return res.status(201).json({
      success: true,
      message: "Query logged",
    });
  } catch (error) {
    console.error("Rate Query Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const getRateQueries = async (req, res) => {
  try {
    const data = await fetchRateQueries();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

import { updateLeadStatus } from "../services/leadService.js";

export const changeLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    await updateLeadStatus(id, status);

    res.json({
      success: true,
      message: "Status updated",
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};