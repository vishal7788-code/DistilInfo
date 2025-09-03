import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Article from "@/models/news";

type NewsApiArticle = {
  author?: string;
  title: string;
  description: string;
  content: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
};

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category") || "health";

    await dbConnect(); // connect to MongoDB

    const res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=us&category=${category.toLowerCase()}&apiKey=${process.env.NEWS_API_KEY}`
    );

    const data = await res.json();
    if (!data.articles) {
      return NextResponse.json({ articles: [] });
    }

    const rephrasedArticles = await Promise.all(
      (data.articles as NewsApiArticle[]).map(async (article) => {
        try {
          const rephrased = await fetch(
            "https://api.openai.com/v1/chat/completions",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
              },
              body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                  {
                    role: "system",
                    content:
                      "You are a helpful assistant that rewrites news articles. Keep the meaning intact, but improve readability. Always respond in JSON with {title, description, content}.",
                  },
                  {
                    role: "user",
                    content: `Rephrase the following news keeping meaning same. 
                      Expand the content into ~250 words by combining description and content for context:
                      {
                        "title": "${article.title}",
                        "description": "${article.description}",
                        "content": "${article.content}"
                      }`,
                  },
                ],
                temperature: 0.7,
                response_format: { type: "json_object" },
              }),
            }
          );

          const openaiRes = await rephrased.json();
          const responseText = openaiRes.choices?.[0]?.message?.content;

          let newTitle = article.title;
          let newDescription = article.description;
          let newContent = article.content;

          try {
            const parsed = JSON.parse(responseText);
            newTitle = parsed.title || article.title;
            newDescription = parsed.description || article.description;
            newContent = parsed.content || article.content;
          } catch (err) {
            console.error("Error parsing OpenAI response:", err, responseText);
          }

          // ✅ Save to DB (insert or update by unique `url`)
          const saved = await Article.create({
            author: article.author,
            title: newTitle,
            description: newDescription,
            content: newContent,
            url: article.url,
            urlToImage: article.urlToImage,
            publishedAt: new Date(article.publishedAt),
            category: category,
          });

          return saved;
        } catch (err) {
          console.error("Error rephrasing article:", err);
          return article;
        }
      })
    );

    return NextResponse.json({ articles: rephrasedArticles });
  } catch (error) {
    console.error("Error fetching news:", error);
    return NextResponse.json(
      { error: "Failed to fetch news" },
      { status: 500 }
    );
  }
}
