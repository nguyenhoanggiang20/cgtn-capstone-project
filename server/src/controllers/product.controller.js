import User from "../models/user.model.js";
import moment from "moment";
import {
  sendWarning,
  sendError,
  sendConflict,
  sendNotFound,
} from "../utils/response.js";

import { HTTP_STATUS, ROLE } from "../utils/constant.js";
import { tokenDecode } from "../middlewares/tokenHandler.js";
import Product from "../models/product.model.js";


//[GET] /getAllProduct for admin
export const getAllProductAdmin = async (req, res) => {
  const { page, limit, status } = Object.assign({}, req.query);
  try {
    var products;
    if (status === undefined) {
      products = await Product.find()
        .populate("subcategory")
        .limit(limit)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 })
        .lean();
    } else {
      products = await Product.find({ status: status })
        .populate("subcategory")
        .limit(limit)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 })
        .lean();
    }

    const totalRows = await Product.countDocuments();
    if (products) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        totalRows,
        products,
      });
    } else {
      sendWarning(res, "Get all product failed");
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] get total product by time
export const getTotalProductByTime = async (req, res) => {
  const { limit } = Object.assign({}, req.query);
  try {
    let query = {
      createdAt: {
        $lte: moment().toDate(),
        $gte: moment().subtract(1, limit).toDate(),
      },
    };
    const total = await Product.find(query).countDocuments();

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      total,
    });
  } catch (error) {
    sendError(res, error);
  }
};
// Get all product for client
export const getAllProduct = async (req, res) => {
  const { page, limit, sortField, sortType } = Object.assign({}, req.query);

  try {
    const products = await Product.find({ status: "active" })
      .populate("subcategory")
      .limit(limit)
      .skip((page - 1) * limit)
      //.sort({ [sortField]: sortType })
      .sort({ createdAt: -1 })
      .lean();

    const totalRows = await Product.countDocuments({ status: "active" });
    if (products) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        totalRows,
        products,
      });
    } else {
      sendWarning(res, "Get all product failed");
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /:productId
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId).populate(
      "subcategory"
    );
    if (product) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        product,
      });
    } else {
      sendWarning(res, "Product not found");
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /subcategory/:subcategoryId
export const getProductBySubcategory = async (req, res) => {
  const { subcategoryId } = req.params;
  const { page, limit, sortField, sortType } = Object.assign({}, req.query);

  try {
    const products = await Product.find({
      subcategory: subcategoryId,
    })
      .populate("subcategory")
      .limit(limit)
      .skip((page - 1) * limit)
      //.sort({ [sortField]: sortType })
      .sort({ createdAt: -1 })
      .lean();

    const totalRows = await Product.countDocuments({
      subcategory: subcategoryId,
    });

    if (products) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        totalRows,
        products,
      });
    } else {
      sendWarning(res, "Product not found");
    }
  } catch (error) {
    sendError(res, error);
  }
};

// [GET] /newest
export const getNewestProduct = async (req, res) => {
  const { page, limit, sortField, sortType } = Object.assign({}, req.query);

  try {
    const products = await Product.find({ status: "active" })
      .populate("subcategory")
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      //.sort({ [sortField]: sortType })
      .lean();
    if (products) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        totalRows: 20,
        products,
      });
    } else {
      sendWarning(res, "Get newest product failed");
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /bestSelling
export const getBestSellingProduct = async (req, res) => {
  const { page, limit, sortField, sortType } = Object.assign({}, req.query);

  try {
    const products = await Product.find({ status: "active" })
      .populate("subcategory")
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ selling: -1 })
      //.sort({ [sortField]: sortType })
      .lean();
    if (products) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        products,
      });
    } else sendWarning(res, "Get best selling product failed!");
  } catch (error) {
    sendError(res, error);
  }
};
// [POST] /create
export const createProduct = async (req, res) => {
  const {
    name,
    code,
    images,
    price,
    available,
    description,
    tags,
    brand,
    subcategory,
    width,
    length,
    weight,
    height,
  } = req.body;

  const checkCode = await Product.findOne({ code: code }).lean();
  try {
    if (checkCode) return sendConflict(res, "code of Product already exist");
    const newProduct = await Product.create({
      name,
      code,
      images,
      price,
      available,
      description,
      tags,
      brand,
      subcategory,
      width,
      length,
      weight,
      height,
    });
    if (!newProduct) return sendWarning(res, "Create Product failed!");

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      newProduct,
    });
  } catch (error) {
    sendError(res, error);
  }
};

// [POST] /bulk-import
export const bulkImportProducts = async (req, res) => {
  const { products } = req.body;

  if (!Array.isArray(products) || products.length === 0) {
    return sendWarning(res, "Products array is required and cannot be empty");
  }

  if (products.length > 100) {
    return sendWarning(res, "Maximum 100 products can be imported at once");
  }

  const results = {
    success: [],
    failed: [],
    skipped: [],
  };

  try {
    // Check for duplicate codes in the import data
    const codes = products.map((p) => p.code?.toLowerCase()).filter(Boolean);
    const duplicateCodes = codes.filter((code, index) => codes.indexOf(code) !== index);
    if (duplicateCodes.length > 0) {
      return sendWarning(
        res,
        `Duplicate codes found in import data: ${duplicateCodes.join(", ")}`
      );
    }

    // Process each product
    for (let i = 0; i < products.length; i++) {
      const productData = products[i];
      const {
        name,
        code,
        images = [],
        price,
        available,
        description = "",
        tags = [],
        brand,
        subcategory,
        width,
        length,
        weight,
        height,
      } = productData;

      // Validate required fields
      if (!name || !code || price === undefined || available === undefined) {
        results.failed.push({
          index: i + 1,
          code: code || "N/A",
          name: name || "N/A",
          error: "Missing required fields: name, code, price, or available",
        });
        continue;
      }

      // Validate price and available
      if (typeof price !== "number" || price <= 0) {
        results.failed.push({
          index: i + 1,
          code,
          name,
          error: "Price must be a positive number",
        });
        continue;
      }

      if (typeof available !== "number" || available < 0) {
        results.failed.push({
          index: i + 1,
          code,
          name,
          error: "Available must be a non-negative number",
        });
        continue;
      }

      // Check if code already exists
      const existingProduct = await Product.findOne({ code: code.toLowerCase() }).lean();
      if (existingProduct) {
        results.skipped.push({
          index: i + 1,
          code,
          name,
          reason: "Product code already exists",
        });
        continue;
      }

      // Create product
      try {
        const newProduct = await Product.create({
          name: name.toLowerCase(),
          code: code.toLowerCase(),
          images: Array.isArray(images) ? images : [],
          price: Number(price),
          available: Number(available),
          description: description || "",
          tags: Array.isArray(tags) ? tags.map((t) => t.toLowerCase()) : [],
          brand: brand ? brand.toLowerCase() : "",
          subcategory: subcategory || null,
          width: width ? Number(width) : undefined,
          length: length ? Number(length) : undefined,
          weight: weight ? Number(weight) : undefined,
          height: height ? Number(height) : undefined,
        });

        results.success.push({
          index: i + 1,
          code,
          name,
          productId: newProduct._id,
        });
      } catch (error) {
        results.failed.push({
          index: i + 1,
          code,
          name,
          error: error.message || "Failed to create product",
        });
      }
    }

    const totalProcessed = results.success.length + results.failed.length + results.skipped.length;

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      message: `Processed ${totalProcessed} products`,
      results: {
        success: results.success.length,
        failed: results.failed.length,
        skipped: results.skipped.length,
        details: {
          success: results.success,
          failed: results.failed,
          skipped: results.skipped,
        },
      },
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[PUT] /:productId/update
export const updateProduct = async (req, res) => {
  const { productId } = req.params;
  const {
    name,
    images,
    price,
    available,
    description,
    tags,
    brand,
    subcategory,
    width,
    length,
    weight,
    height,
  } = req.body;

  try {
    //Check product exist
    const checkProductId = await Product.findById(productId);
    if (checkProductId.length === 0)
      return sendNotFound(res, "ProductId not exist");

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        $set: {
          name,
          images,
          price,
          available,
          description,
          tags,
          brand,
          subcategory,
          width,
          length,
          weight,
          height,
        },
      },
      { new: true }
    ).populate("subcategory");

    if (!updateProduct) {
      sendWarning(res, "Update product failed");
    } else {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        product: updatedProduct,
      });
    }
  } catch (error) {
    sendError(res, error);
  }
};

export const changeProductStatus = async (req, res) => {
  const { productId } = req.params;

  try {
    //Check product exist
    const currentProduct = await Product.findById(productId);

    if (currentProduct.length === 0)
      return sendWarning(res, "Product is not exist");

    const currentStatus = currentProduct.status;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        $set: {
          status: currentStatus === "active" ? "inactive" : "active",
        },
      },
      { new: true }
    );
    if (!updatedProduct)
      return sendWarning(res, "Update product status failed");
    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      productStatus: updatedProduct.status,
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /check-upc
export const checkCodeProduct = async (req, res) => {
  const { code } = req.query;
  try {
    const check = await Product.findOne({ code: code }).lean();

    if (check) return sendConflict(res, "code of Product already exist!!");
    else {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        message: "code of product usable.",
      });
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /brand Get all brand
export const getAllBrand = async (req, res) => {
  try {
    const brands = await Product.distinct("brand");

    if (!brands) return sendWarning(res, "Get all warning failed");
    else {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        brands,
      });
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /brand/check Check brand exist
export const checkBrandExist = async (req, res) => {
  const { brand } = req.body;
  try {
    const isBrandExist = await Product.find({ brand: brand.toLowerCase() });

    if (isBrandExist.length !== 0)
      return sendWarning(res, "Brand name already exist");
    else {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        message: "Brand name is useable",
      });
    }
  } catch (error) {
    sendError(res, error);
  }
};

export const searchProduct = async (req, res) => {
  const { q, name, code, page, limit, sortField, sortType } = Object.assign(
    {},
    req.query
  );

  var query = {};

  // Support 'q' parameter for general search (used by client)
  // If 'q' is provided, search in name, description, tags, and brand
  if (q && q.trim() !== "") {
    const searchTerm = q.trim();
    query.$or = [
      { name: { $regex: searchTerm, $options: "i" } },
      { description: { $regex: searchTerm, $options: "i" } },
      { tags: { $in: [new RegExp(searchTerm, "i")] } },
      { brand: { $regex: searchTerm, $options: "i" } },
    ];
  } else {
    // Support 'name' and 'code' parameters for specific searches (used by admin)
    // Only add name regex if name is provided and not empty
    if (name && name.trim() !== "") {
      query.name = {
        $regex: name.trim(),
        $options: "i",
      };
    }

    // Only add code regex if code is provided and not empty
    if (code && code.trim() !== "") {
      query.code = {
        $regex: code.trim(),
        $options: "i",
      };
    }
  }

  // If no search criteria provided, return empty results
  if (!q && !name && !code) {
    return res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRows: 0,
      products: [],
    });
  }

  //if user not logged in or user role is not admin or mod, return active product only
  const tokenDecoded = await tokenDecode(req);
  if (tokenDecoded) {
    const userId = tokenDecoded.id;
    const user = await User.findById(userId).select("username role");
    //check user role is user
    if (user.role === "user") query["status"] = "active";
  } else {
    query["status"] = "active";
  }

  try {
    const products = await Product.find(query)
      .populate("subcategory")
      .limit(limit)
      .skip((page - 1) * limit)
      //.sort({ [sortField]: sortType })
      .sort({ createdAt: -1 })
      .lean();
    const totalRows = await Product.find(query).countDocuments();

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRows,
      products,
    });
  } catch (error) {
    sendError(res, error);
  }
};

export const filterProduct = async (req, res) => {
  const { page, limit, sortField, sortType, sort } = req.query
  const { subCategoryId, brand, discount, rating, minPrice, maxPrice } = req.query
  var query = {};
  if (subCategoryId !== undefined) query["subcategory"] = subCategoryId;
  if (brand !== undefined) {
    const brandArr = brand.split(",");
    query["brand"] = { $in: brandArr };
  }
  if (discount !== undefined) query["discount"] = { $lt: discount };
  if (rating !== undefined) query["avg_review"] = { $lt: rating };
  
  // Add price filtering
  if (minPrice !== undefined || maxPrice !== undefined) {
    query["price"] = {};
    if (minPrice !== undefined) {
      query["price"]["$gte"] = Number(minPrice);
    }
    if (maxPrice !== undefined) {
      query["price"]["$lte"] = Number(maxPrice);
    }
  }

  //if user not logged in or user role is not admin or mod, return active product only
  const tokenDecoded = await tokenDecode(req);
  if (tokenDecoded) {
    const userId = tokenDecoded.id;
    const user = await User.findById(userId).select("username role");
    //check user role is user
    if (user && user.role === "user") query["status"] = "active";
  } else {
    query["status"] = "active";
  }

  // Parse sort parameter
  let sortObj = { createdAt: -1 }; // default sort
  if (sort) {
    if (sort === "price-asc") {
      sortObj = { price: 1 };
    } else if (sort === "price-desc") {
      sortObj = { price: -1 };
    } else if (sort === "newest") {
      sortObj = { createdAt: -1 };
    } else if (sort === "name") {
      sortObj = { name: 1 };
    } else if (sort === "best-selling") {
      sortObj = { selling: -1 };
    }
  }

  try {
    const products = await Product.find(query)
      .populate("subcategory")
      .limit(limit)
      .skip((page - 1) * limit)
      .sort(sortObj)
      .lean();
    const totalRows = await Product.find(query).countDocuments();

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRows,
      products,
    });
  } catch (error) {
    sendError(res, error);
  }
};

