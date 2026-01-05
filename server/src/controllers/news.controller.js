import { HTTP_STATUS } from "../utils/constant.js";
import { sendError, sendWarning, sendNotFound } from "../utils/response.js";
import News from "../models/news.model.js";

// Get all news
export const getAllNews = async (req, res) => {
  try {
    const { category, page = 1, limit = 10 } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const query = { status: 'active' };
    if (category && (category === 'general' || category === 'tech')) {
      query.category = category;
    }

    const news = await News.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await News.countDocuments(query);

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      news,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Get news by ID
export const getNewsById = async (req, res) => {
  const { newsId } = req.params;
  try {
    const news = await News.findById(newsId);
    if (!news) return sendNotFound(res, "News not found");
    
    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      news,
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Create news
export const createNews = async (req, res) => {
  const { title, content, excerpt, image, category, author } = req.body;
  try {
    const newNews = await News.create({
      title,
      content,
      excerpt,
      image,
      category: category || 'general',
      author,
      status: 'active',
    });

    if (!newNews) return sendWarning(res, "Create news failed");

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      news: newNews,
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Update news
export const updateNews = async (req, res) => {
  const { newsId } = req.params;
  const { title, content, excerpt, image, category, author, status } = req.body;
  
  try {
    const updateData = {};
    if (title) updateData.title = title;
    if (content) updateData.content = content;
    if (excerpt !== undefined) updateData.excerpt = excerpt;
    if (image) updateData.image = image;
    if (category) updateData.category = category;
    if (author) updateData.author = author;
    if (status) updateData.status = status;

    const updatedNews = await News.findByIdAndUpdate(
      newsId,
      { $set: updateData },
      { new: true }
    );

    if (!updatedNews) return sendNotFound(res, "News not found");

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      news: updatedNews,
    });
  } catch (error) {
    sendError(res, error);
  }
};

// Delete news
export const deleteNews = async (req, res) => {
  const { newsId } = req.params;
  try {
    const deletedNews = await News.findByIdAndDelete(newsId);
    if (!deletedNews) return sendNotFound(res, "News not found");

    res.status(HTTP_STATUS.SUCCESS).json({
      success: true,
      status: 200,
      message: "Delete news successfully",
    });
  } catch (error) {
    sendError(res, error);
  }
};

