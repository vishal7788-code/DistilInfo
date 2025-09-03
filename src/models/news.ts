import mongoose, { Schema, Document, Model } from "mongoose";


export interface IArticle extends Document {
  author?: string;
  title: string;
  description?: string;
  url: string;
  urlToImage?: string;
  publishedAt: Date;
  content?: string;
  category?: string; 
}

// Define the schema
const ArticleSchema: Schema<IArticle> = new Schema<IArticle>(
  {
    author: { type: String },
    title: { type: String, required: true },
    description: { type: String },
    url: { type: String, required: true, unique: true },
    urlToImage: { type: String },
    publishedAt: { type: Date, required: true },
    content: { type: String },
    category: { type: String }, 
  },
  {
    timestamps: true, 
  }
);

const Article: Model<IArticle> =
  mongoose.models.Article || mongoose.model<IArticle>("Article", ArticleSchema);

export default Article;
