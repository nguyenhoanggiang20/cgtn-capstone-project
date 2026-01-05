import mongoose from 'mongoose';
import moment from 'moment';

import Order from '../models/order.model.js';
import User from '../models/user.model.js';
import Product from '../models/product.model.js';
import Coupon from '../models/coupon.model.js';
import { checkCode } from './coupon.controller.js';

import { tokenDecode } from '../middlewares/tokenHandler.js';
import {
  sendWarning,
  sendError,
  sendConflict,
  sendNotFound,
} from '../utils/response.js';
import { HTTP_STATUS, ROLE } from '../utils/constant.js';



//[GET] /getAllOrder
export const getAllOrder = async (req, res) => {
  const { page, limit } = Object.assign({}, req.query);
  try {
    const orders = await Order.find()
      .populate("products.product")
      .populate("coupon")
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      .lean();

    const totalRows = await Order.countDocuments();

    if (orders) {
      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        totalRows,
        orders,
      });
    } else {
      sendWarning(res, "Get all order failed");
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /getOrderById
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId)
      .populate("products.product")
      .populate("coupon");
    if (
      req.user.role === ROLE.OWNER ||
      req.user.role === ROLE.ADMIN ||
      req.user.role === ROLE.MOD ||
      req.user._id.toString() === order.user.toString()
    ) {
      if (order) {
        res.status(HTTP_STATUS.SUCCESS).json({
          success: true,
          status: 200,
          order,
        });
      } else {
        sendWarning(res, "Order not found!");
      }
    } else return sendWarning(res, "You can't access this resource");
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /getTotalOrderByTime
export const getTotalOrderByTime = async (req, res) => {
  const { limit } = Object.assign({}, req.query);
  try {
    let query = {
      createdAt: {
        $lte: moment().toDate(),
        $gte: moment().subtract(1, limit).toDate(),
      },
    };
    const total = await Order.find(query).countDocuments();

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      total,
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /getTotalRevenue
export const getTotalRevenue = async (req, res) => {
  const { limit } = Object.assign({}, req.query);
  try {
    const result = await Order.aggregate([
      {
        $match: {
          createdAt: {
            $lte: moment().toDate(),
            $gte: moment().subtract(1, limit).toDate(),
          },
        },
      },
      {
        $unwind: "$products",
      },
      {
        $lookup: {
          from: "products",
          localField: "products.product",
          foreignField: "_id",
          as: "product",
        },
      },
      {
        $unwind: "$product",
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: {
              $multiply: ["$products.quantity", "$product.price"],
            },
          },
        },
      },
    ]);

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRevenue: result.length > 0 ? result[0].totalRevenue : 0,
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /getTotalRevenueByProductId
export const getTotalRevenueId = async (req, res) => {
  const { productId } = Object.assign({}, req.params);
  try {
    const check = await Product.findById(productId);

    if (!check) return sendNotFound(res, "productId not found!");

    const result = await Order.aggregate([
      {
        $unwind: "$products",
      },
      {
        $match: {
          "products.product": new mongoose.Types.ObjectId(productId),
        },
      },
      {
        $group: {
          _id: null,
          totalRevenue: {
            $sum: {
              $multiply: ["$products.quantity", "$products.currentPrice"],
            },
          },
        },
      },
    ]);

    console.log(result);

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRevenue: result.length > 0 ? result[0].totalRevenue : 0,
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /getOrderByUserId
export const getOrderByUserId = async (req, res) => {
  const { userId } = req.params;
  try {
    if (
      req.user.role === ROLE.OWNER ||
      req.user.role === ROLE.ADMIN ||
      req.user.role === ROLE.MOD ||
      req.user._id.toString() === userId
    ) {
      const orders = await Order.find({ user: userId })
        .populate("products.product")
        .populate("coupon")
        .populate("user", "username email phone")
        .lean();

      if (!orders) return sendWarning(res, "Get orders failed!");

      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        orders,
      });
    } else return sendWarning(res, "You can't access this resource");
  } catch (error) {
    sendError(res, error);
  }
};

//[POST] /createOrder
export const createOrder = async (req, res) => {
  let userId;
  const { products, customerInfo, paymentType, coupon: couponCode } =
    req.body;

  //Nếu người dùng đăng nhập thì lấy userId
  const tokenDecoded = await tokenDecode(req);
  if (tokenDecoded) {
    userId = tokenDecoded.id;
  }

  try {
    // Calculate subtotal from products
    let subtotal = 0;
    let coupon = null;
    let discountAmount = 0;
    let totalAmount = 0;

    // Calculate subtotal
    for (let i = 0; i < products.length; i++) {
      const { product, quantity } = products[i];
      const productAvailable = await Product.findById(product).select("price");
      if (productAvailable) {
        subtotal += productAvailable.price * quantity;
      }
    }

    // Validate and apply coupon if provided
    if (couponCode) {
      const couponResult = await checkCode(couponCode);
      if (typeof couponResult === "string") {
        // Coupon validation failed
        return res.status(HTTP_STATUS.BAD_REQUEST).json({
          success: false,
          status: 400,
          message: couponResult,
        });
      }
      
      // Coupon is valid
      coupon = await Coupon.findOne({ code: couponCode });
      if (coupon) {
        discountAmount = Math.round((subtotal * coupon.discount) / 100);
        totalAmount = subtotal - discountAmount;
      } else {
        totalAmount = subtotal;
      }
    } else {
      totalAmount = subtotal;
    }

    // Treat "cash" the same as "offline" for logic, but preserve original value for database
    const normalizedPaymentType = paymentType === "cash" ? "offline" : paymentType;
    
    if (normalizedPaymentType === "offline") {
      const newOrder = await createOrderController(
        products,
        customerInfo,
        paymentType, // Save original "cash" value to database
        "unpaid",
        userId,
        null,
        null,
        coupon ? coupon._id : null,
        subtotal,
        discountAmount,
        totalAmount
      );

      // Decrease coupon available count if coupon was used
      if (coupon) {
        await Coupon.findByIdAndUpdate(coupon._id, {
          $inc: { available: -1 }
        });
      }

      increaseProductSold(products);

      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        newOrder,
      });
    } else {
      // Online payment
      const newOrder = await createOrderController(
        products,
        customerInfo,
        "online",
        "unpaid",
        userId,
        null,
        null,
        coupon ? coupon._id : null,
        subtotal,
        discountAmount,
        totalAmount
      );

      // Decrease coupon available count if coupon was used
      if (coupon) {
        await Coupon.findByIdAndUpdate(coupon._id, {
          $inc: { available: -1 }
        });
      }

      increaseProductSold(products);

      res.status(HTTP_STATUS.SUCCESS).json({
        success: true,
        status: 200,
        newOrder,
      });
    }
  } catch (error) {
    sendError(res, error);
  }
};

//[GET] /searchOrder
export const searchOrder = async (req, res) => {
  const { name, code, phone, page, limit } = Object.assign({}, req.query);
  const { user } = req;

  var regex = {
    "customerInfo.fullname": {
      $regex: name ? name : "",
      $options: "i",
    },
    code: {
      $regex: code ? code : "",
      $options: "i",
    },
    "customerInfo.phone": {
      $regex: phone ? phone : "",
      $options: "i",
    },
  };

  if (user.role === ROLE.USER) {
    regex["user"] = user._id;
  }

  try {
    const orders = await Order.find(regex)
      .populate("products.product")
      .populate("coupon")
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      .lean();
    const totalRows = await Order.find(regex).countDocuments();

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRows,
      orders,
    });
  } catch (error) {
    sendError(res, error);
  }
};

export const changeOrderStatus = async (req, res) => {
  const { orderId } = req.params;
  const { status } = Object.assign({}, req.body);
  try {
    //Check Order exist
    const currentOrder = await Order.findById(orderId);
    if (!currentOrder)
      return sendWarning(res, "Order is not exist");
    if (status === "pendding")
      return sendWarning(res, "cannot be changed to pending!");
    if (status === "completed" && currentOrder.status === "completed")
      return sendConflict(res, "status already exists!");
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      {
        $set: {
          status: status,
        },
      },
      { new: true }
    );
    if (!updatedOrder) return sendWarning(res, "Update Order status failed");

    //tăng selling của product khi status -> completed
    if (status === "completed") {
      currentOrder.products.forEach(async (element) => {
        const { product, quantity } = element;
        await Product.findByIdAndUpdate(product, {
          $inc: {
            selling: quantity,
          },
        });
      });
    }
    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      OrderStatus: updatedOrder.status,
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[PUT] /payment-status/:orderId - Update payment status (admin only)
export const updatePaymentStatus = async (req, res) => {
  const { orderId } = req.params;
  const { paymentStatus } = req.body;
  
  try {
    // Check if order exists
    const currentOrder = await Order.findById(orderId);
    if (!currentOrder) {
      return sendNotFound(res, "Order not found");
    }

    // Validate payment status
    if (paymentStatus !== "paid" && paymentStatus !== "unpaid") {
      return res.status(HTTP_STATUS.BAD_REQUEST).json({
        success: false,
        status: 400,
        message: "Invalid payment status. Must be 'paid' or 'unpaid'",
      });
    }

    const updateData = {
      paymentStatus: paymentStatus,
    };

    // If marking as paid and order is pending, auto-confirm it
    if (paymentStatus === "paid" && currentOrder.status === "pending") {
      updateData.status = "confirmed";
      updateData.payDate = new Date();
    }

    // If marking as paid, set payDate if not already set
    if (paymentStatus === "paid" && !currentOrder.payDate) {
      updateData.payDate = new Date();
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      {
        $set: updateData,
      },
      { new: true }
    )
      .populate("products.product")
      .populate("coupon");

    if (!updatedOrder) {
      return sendWarning(res, "Failed to update payment status");
    }

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      order: updatedOrder,
      message: `Payment status updated to ${paymentStatus}`,
    });
  } catch (error) {
    sendError(res, error);
  }
};

//[PUT] /cancel/:orderId - Cancel order by user (user can only cancel their own orders)
export const cancelOrderByUser = async (req, res) => {
  const { orderId } = req.params;
  const userId = req.user._id.toString();
  const userRole = req.user.role;

  try {
    // Check if order exists
    const currentOrder = await Order.findById(orderId);
    if (!currentOrder) {
      return sendNotFound(res, "Order not found");
    }

    // Check if user is the owner of the order or is admin/owner/mod
    const isOwner = currentOrder.user && currentOrder.user.toString() === userId;
    const isAdmin = userRole === ROLE.ADMIN || userRole === ROLE.OWNER || userRole === ROLE.MOD;

    if (!isOwner && !isAdmin) {
      return sendWarning(res, "You can only cancel your own orders");
    }

    // Check if order status is pending
    if (currentOrder.status !== "pending") {
      return sendWarning(res, "Only pending orders can be canceled");
    }

    // Check if order is already canceled
    if (currentOrder.status === "canceled") {
      return sendConflict(res, "Order is already canceled");
    }

    // Update order status to canceled
    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      {
        $set: {
          status: "canceled",
        },
      },
      { new: true }
    )
      .populate("products.product")
      .populate("coupon");

    if (!updatedOrder) {
      return sendWarning(res, "Failed to cancel order");
    }

    // Return product quantities (increase available)
    await toggleProductQuantity(currentOrder.products, "increase");

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      order: updatedOrder,
      message: "Order canceled successfully",
    });
  } catch (error) {
    sendError(res, error);
  }
};


export const filterOrder = async (req, res) => {
  const {
    page,
    limit,
    status,
    paymentStatus,
    paymentType,
    code,
  } = Object.assign({}, req.query);

  var query = {};
  if (status !== undefined) query["status"] = status;
  if (paymentStatus !== undefined) query["paymentStatus"] = paymentStatus;
  if (paymentType !== undefined) query["paymentType"] = paymentType;
  if (code !== undefined && code !== "")
    query["code"] = {
      $regex: code ? code : "",
      $options: "i",
    };

  try {
    const orders = await Order.find(query)
      .limit(limit)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 })
      .lean();
    const totalRows = await Order.find(query).countDocuments();

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      totalRows,
      orders,
    });
  } catch (error) {
    sendError(res, error);
  }
};


export const toggleProductQuantity = async (products, type) => {
  products.forEach(async (element) => {
    const { product, quantity } = element;
    const updateProduct = await Product.findByIdAndUpdate(product, {
      $inc: {
        available: type === "decrease" ? -quantity : quantity,
      },
    });
  });
};

export const increaseProductSold = async (products) => {
  for (const item of products) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: {
        selling: item.quantity,
      },
    });
  }
};

export const createOrderController = async (
  products,
  customerInfo,
  paymentType,
  paymentStatus,
  userId,
  transactionNo,
  payDate,
  couponId,
  subtotal,
  discountAmount,
  totalAmount
) => {
  let { fullname, address, phone, email } = customerInfo;

  for (let i = 0; i < products.length; i++) {
    const { product, quantity } = products[i];
    const productAvailable = await Product.findById(product).select(
      "available price"
    );

    if (!productAvailable) {
      throw new Error(`Product ${product} not found`);
    }

    if (quantity > productAvailable.available) {
      throw new Error(`Product quantity exceeds available! Product: ${products[i].product}, Available: ${productAvailable.available}, Requested: ${quantity}`);
    }
    products[i]["currentPrice"] = productAvailable.price;
  }

  const data = {};
  data["products"] = products;
  data["customerInfo"] = {
    fullname,
    address,
    phone,
    email,
  };
  data["paymentType"] = paymentType;
  data["paymentStatus"] = paymentStatus;
  data["subtotal"] = subtotal || 0;
  data["discountAmount"] = discountAmount || 0;
  data["totalAmount"] = totalAmount || subtotal || 0;

  if (userId) data["user"] = userId;
  if (transactionNo) data["transactionNo"] = transactionNo;
  if (payDate) data["payDate"] = payDate;
  if (couponId) data["coupon"] = couponId;

  // trừ số lượng sản phẩm từ Product
  toggleProductQuantity(products, "decrease");

  const newOrder = await Order.create(data);

  if (!newOrder) {
    //nếu tạo mới k thành công thì trả lại số lượng về sp
    toggleProductQuantity(products, "increase");
  }

  return newOrder;
};
