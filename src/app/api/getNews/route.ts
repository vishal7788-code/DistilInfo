import dbConnect from "@/lib/dbConnect";
import Article from "@/models/news";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    await dbConnect();

    const articles = await Article.find().sort({ publishedAt: -1 }).limit(20);

    return NextResponse.json({ articles });
  } catch (error) {
    console.error("Error fetching articles from DB:", error);
    return NextResponse.json(
      { error: "Failed to fetch articles from database" },
      { status: 500 }
    );
  }
}
