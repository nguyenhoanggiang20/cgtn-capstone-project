import { HTTP_STATUS } from "../utils/constant.js";
import { sendError, sendWarning, sendNotFound } from "../utils/response.js";
import Sample from "../models/sample.model.js";

// Get sample by name
export const getSampleByName = async (req, res) => {
  const { name } = req.params;
  try {
    const sample = await Sample.findOne({ name: name.toLowerCase() });
    if (!sample) {
      return res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        sample: null,
        message: "Sample not found",
      });
    }

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      sample,
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Get all samples (admin only)
export const getAllSamples = async (req, res) => {
  try {
    const samples = await Sample.find().sort({ createdAt: -1 });
    
    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      samples,
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Create or update sample
export const createOrUpdateSample = async (req, res) => {
  const { name, data } = req.body;
  
  if (!name || !data) {
    return sendWarning(res, "Name and data are required");
  }

  try {
    const sample = await Sample.findOneAndUpdate(
      { name: name.toLowerCase() },
      {
        name: name.toLowerCase(),
        data,
      },
      {
        new: true,
        upsert: true,
      }
    );

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      sample,
      message: sample.isNew ? "Sample created successfully" : "Sample updated successfully",
    });
  } catch (error) {
    sendError(res, error);
  }
};

