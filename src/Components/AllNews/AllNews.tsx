"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useNews } from "@/Context/NewsContext";
import Image from "next/image";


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

export default function NewsFeed() {
const { articles, setArticles } = useNews()
  const [visibleCount, setVisibleCount] = useState(9)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch("/api/getNews")
        const data = await res.json()
        const articlesWithIds = (data.articles || []).map((article: Article, index: number) => ({
          ...article,
          _id: article._id || index.toString() // Ensure each article has an ID
        }))
        setArticles(articlesWithIds)
      } catch (err) {
        console.error("Error fetching articles:", err)
      } finally {
        setLoading(false)
      }
    }

    if (articles.length === 0) { // Only fetch if we don't have articles
      fetchArticles()
    } else {
      setLoading(false)
    }
  }, [articles.length, setArticles])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-violet-200/20 rounded-full animate-spin border-t-cyan-400"></div>
          </div>
          <p className="text-violet-200/80 font-medium">Loading news...</p>
        </div>
      </div>
    );
  }

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const publishedDate = new Date(dateString);
    const diffInHours = Math.floor(
      (now.getTime() - publishedDate.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours === 1) return "1 hour ago";
    if (diffInHours < 24) return `${diffInHours} hours ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return "1 day ago";
    return `${diffInDays} days ago`;
  };

  const trimDescription = (description: string, maxLength: number = 100) => {
    if (!description) return "";
    if (description.length <= maxLength) return description;
    return description.substring(0, maxLength).trim() + "...";
  };

  return (
    <div className="h-screen">
      {/* Articles Feed */}
      <div className="max-w-7xl mx-auto px-4 pb-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(0, visibleCount).map((article, idx) => {
            const author =
              article.author || article.source?.name || "Unknown Source";
            const timeAgo = article.publishedAt
              ? formatTimeAgo(article.publishedAt)
              : "";
            const trimmedDescription = trimDescription(
              article.description,
              120
            );
            const articleId = article._id || idx.toString();

            return (
              <article
                key={articleId}
                className="group bg-white/5 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-400/30 transition-all duration-300 hover:bg-white/10 flex flex-col h-full"
              >
                {/* Image Section - Fixed Height */}
                <div className="relative h-48 overflow-hidden flex-shrink-0">
                  {article.urlToImage ? (
                    <Image
                      src={article.urlToImage}
                      alt={article.title}
                      priority
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-cyan-600/20 to-cyan-800/20 flex items-center justify-center">
                      <div className="text-6xl opacity-20">📰</div>
                    </div>
                  )}

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  {/* Original Link */}
                  <Link
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                    aria-label="View original article"
                  >
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </Link>

                  {/* Time Badge */}
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                      {timeAgo}
                    </span>
                  </div>
                </div>

                {/* Content Section - Flexible Height */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Title */}
                  <h2 className="text-lg font-bold text-white leading-tight mb-3 group-hover:text-violet-100 transition-colors h-14 overflow-hidden">
                    <span className="line-clamp-2">{article.title}</span>
                  </h2>

                  {/* Description */}
                  <p className="text-cyan-200/70 text-sm leading-relaxed mb-4 h-12 overflow-hidden">
                    {trimmedDescription}
                  </p>

                  {/* Author Info & Read More */}
                  <div className="flex items-center justify-between mt-auto">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs font-semibold">
                          {author.charAt(0)}
                        </span>
                      </div>
                      <span className="text-cyan-200/80 text-sm font-medium truncate">
                        {author}
                      </span>
                    </div>
                  <Link
                      href={`/Details/${articleId}`} // Updated to use dynamic route
                      className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm transition-colors flex-shrink-0"
                    >
                      Read →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Load More Button */}
        {visibleCount < articles.length && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 9)}
              className="relative z-50 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105"
            >
              Load More Stories
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
