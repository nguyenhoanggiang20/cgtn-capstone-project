import mongoose from 'mongoose';

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    excerpt: {
      type: String,
    },
    image: {
      url: { type: String },
      public_id: { type: String },
    },
    category: {
      type: String,
      enum: ['general', 'tech'],
      default: 'general',
      lowercase: true,
    },
    author: {
      type: String,
    },
    status: {
      type: String,
      default: 'active',
      lowercase: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('News', newsSchema);

