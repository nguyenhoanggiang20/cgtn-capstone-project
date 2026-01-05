import {
  HTTP_STATUS,
  CLOUDINARY_PRODUCT_FOLDER,
  CLOUDINARY_AVATAR_FOLDER,
} from "../utils/constant.js";
import express from "express";
import { sendWarning, sendError } from "../utils/response.js";
import { v2 as cloudinary } from "cloudinary";
import path from "path";
import fs from "fs";


export const upload = (req, res) => {
  const { folder } = req.body;
  uploadImage(req, res, folder);
};

const uploadImage = async (req, res, folder) => {
  try {
    const file = req.files;

    //Check file
    if (!file) return sendWarning(res, "No image found");

    const image = file.image;
    const extensionName = path.extname(image.name); // fetch the file extension
    const allowedExtension = [".png", ".jpg", ".jpeg"];

    //Check extensions
    if (!allowedExtension.includes(extensionName)) {
      return sendWarning(res, "Image extension is not supported");
    }

    //upload
    const response = await cloudinary.uploader.upload(image.tempFilePath, {
      folder: folder,
      public_id: `${Date.now()}`,
      resource_type: "auto",
    });

    if (!response) return sendWarning(res, "Upload image failed");

    //Clear temp file
    const directory = "tmp";
    fs.readdir(directory, (err, files) => {
      if (err) throw err;

      for (const file of files) {
        fs.unlink(path.join(directory, file), (err) => {
          if (err) throw err;
        });
      }
    });

    //response
    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      image: {
        url: response.url,
        public_id: response.public_id,
      },
    });
  } catch (error) {
    sendError(res, error);
  }
};

export const deleteImage = async (req, res) => {
  const { public_id } = req.body;
  try {
    const response = await cloudinary.uploader.destroy(public_id);

    // Handle different Cloudinary response results
    if (response.result === "ok") {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        message: "Delete image successfully",
      });
    } else if (response.result === "not found") {
      // Image doesn't exist, but we'll treat it as success since the goal is to remove it
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        message: "Image not found (already deleted or never existed)",
      });
    } else {
      return sendWarning(res, "Delete image failed");
    }
  } catch (error) {
    sendError(res, error);
  }
};

// Upload image from URL
export const uploadFromUrl = async (req, res) => {
  const { imageUrl, folder } = req.body;

  if (!imageUrl) {
    return sendWarning(res, "Image URL is required");
  }

  // Validate URL format
  try {
    new URL(imageUrl);
  } catch (error) {
    return sendWarning(res, "Invalid image URL format");
  }

  try {
    // Upload directly from URL to Cloudinary
    const response = await cloudinary.uploader.upload(imageUrl, {
      folder: folder || CLOUDINARY_PRODUCT_FOLDER,
      public_id: `${Date.now()}_${Math.random().toString(36).substring(7)}`,
      resource_type: "auto",
    });

    if (!response) {
      return sendWarning(res, "Upload image from URL failed");
    }

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      image: {
        url: response.url,
        public_id: response.public_id,
      },
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Bulk upload images from URLs
export const bulkUploadFromUrls = async (req, res) => {
  const { imageUrls, folder } = req.body;

  if (!Array.isArray(imageUrls) || imageUrls.length === 0) {
    return sendWarning(res, "Image URLs array is required and cannot be empty");
  }

  if (imageUrls.length > 50) {
    return sendWarning(res, "Maximum 50 images can be uploaded at once");
  }

  const results = {
    success: [],
    failed: [],
  };

  const uploadFolder = folder || CLOUDINARY_PRODUCT_FOLDER;

  try {
    // Process images in parallel with limit
    const uploadPromises = imageUrls.map(async (imageUrl, index) => {
      try {
        // Validate URL format
        try {
          new URL(imageUrl);
        } catch (error) {
          results.failed.push({
            index: index + 1,
            url: imageUrl,
            error: "Invalid URL format",
          });
          return;
        }

        const response = await cloudinary.uploader.upload(imageUrl, {
          folder: uploadFolder,
          public_id: `${Date.now()}_${index}_${Math.random().toString(36).substring(7)}`,
          resource_type: "auto",
        });

        if (response) {
          results.success.push({
            index: index + 1,
            url: imageUrl,
            image: {
              url: response.url,
              public_id: response.public_id,
            },
          });
        } else {
          results.failed.push({
            index: index + 1,
            url: imageUrl,
            error: "Upload failed",
          });
        }
      } catch (error) {
        results.failed.push({
          index: index + 1,
          url: imageUrl,
          error: error.message || "Failed to upload image",
        });
      }
    });

    await Promise.all(uploadPromises);

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      message: `Processed ${imageUrls.length} images`,
      results: {
        success: results.success.length,
        failed: results.failed.length,
        details: {
          success: results.success,
          failed: results.failed,
        },
      },
    });
  } catch (error) {
    sendError(res, error);
  }
};
