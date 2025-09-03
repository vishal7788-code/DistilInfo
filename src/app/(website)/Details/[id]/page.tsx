"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useNews } from "@/Context/NewsContext";
import NewsDetail from "@/Components/EachNews/EachNews";

type Article = {
  _id?: string;
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  source?: { name: string };
  publishedAt: string;
  content?: string;
  author?: string;
};

type RelatedArticle = {
  _id: string;
  title: string;
  urlToImage?: string;
  publishedAt: string;
  url: string;
  author?: string;
  source?: { name: string };
};
export default function NewsDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { articles, getArticleById } = useNews();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<RelatedArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (articles.length === 0) {
      router.push("/");
      return;
    }

    const articleId = params.id as string;
    const foundArticle = getArticleById(articleId);

    if (!foundArticle) {
      router.push("/");
      return;
    }

    setArticle(foundArticle);

    const otherArticles = articles.filter((a) => a._id !== foundArticle._id);

    const shuffled = [...otherArticles].sort(() => 0.5 - Math.random());
    setRelatedArticles(
      shuffled.slice(0, 5).map((a, idx) => ({
        ...a,
        _id: a._id || idx.toString(),
      }))
    );

    setLoading(false);
  }, [articles, params.id, getArticleById, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-400">
        Loading...
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        No article selected. Please go back and choose one.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      <NewsDetail article={article} relatedAllArticles={relatedArticles} />
    </div>
  );
}
