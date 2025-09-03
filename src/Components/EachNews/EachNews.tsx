"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"

type Article = {
  _id?: string
  title: string
  description: string
  url: string
  urlToImage?: string
  source?: { name: string }
  publishedAt: string
  content?: string
  author?: string
}

type RelatedArticle = {
  _id: string
  title: string
  urlToImage?: string
  publishedAt: string
  url: string
  author?: string
  source?: { name: string }
}

export default function NewsDetail({
  article,
  relatedAllArticles,
}: {
  article: Article
  relatedAllArticles: RelatedArticle[]
}) {
  const [relatedArticles, setRelatedArticles] = useState<RelatedArticle[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setRelatedArticles(relatedAllArticles)
    setLoading(false)
  }, [relatedAllArticles]) 

  const formatTimeAgo = (dateString: string) => {
    const now = new Date()
    const publishedDate = new Date(dateString)
    const diffInHours = Math.floor((now.getTime() - publishedDate.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours === 1) return "1 hour ago"
    if (diffInHours < 24) return `${diffInHours} hours ago`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays === 1) return "1 day ago"
    return `${diffInDays} days ago`
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-violet-200/20 rounded-full animate-spin border-t-cyan-400"></div>
          </div>
          <p className="text-violet-200/80 font-medium">Loading article...</p>
        </div>
      </div>
    )
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white">Article not found</p>
      </div>
    )
  }

  const author = article.author || article.source?.name || "Unknown Source"
  const timeAgo = article.publishedAt ? formatTimeAgo(article.publishedAt) : ""

  return (
    <div className="h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="relative z-50 inline-flex items-center text-cyan-400 hover:text-cyan-300 transition-colors mb-2 group"
        >
          <svg
            className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to News Feed
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Article */}
          <div className="lg:col-span-2">
            <article className="bg-white/5 backdrop-blur-lg rounded-3xl overflow-hidden border border-white/10">
              {/* Hero Image */}
              {article.urlToImage && (
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={article.urlToImage}
                    alt={article.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
              )}

              {/* Article Content */}
              <div className="p-8">
                {/* Meta Info */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-semibold">{author.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-cyan-200 text-sm font-medium">{author}</p>
                      <p className="text-cyan-200/60 text-xs">{timeAgo}</p>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-3xl lg:text-4xl font-bold text-white leading-tight mb-6">
                  {article.title}
                </h1>

                {/* Description */}
                <p className="text-cyan-200/80 text-lg leading-relaxed mb-8 font-medium">
                  {article.description}
                </p>

                {/* Article Content */}
                <div className="prose prose-invert prose-cyan max-w-none">
                  {article.content?.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="text-white/90 leading-relaxed mb-6 text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Related Articles */}
            <div className="bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 p-6 sticky top-8">
              <h2 className="text-xl font-bold text-white mb-6">Related Articles</h2>
              <div className="space-y-4">
                {relatedArticles.map((relatedArticle) => (
                  <Link
                    key={relatedArticle._id}
                    href={`/Details/${relatedArticle._id}`}
                    className="group block p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-cyan-400/30 hover:bg-white/10 transition-all duration-300"
                  >
                    <div className="flex space-x-3">
                      {relatedArticle.urlToImage && (
                        <div className="relative w-16 h-16 flex-shrink-0">
                          <Image
                            src={relatedArticle.urlToImage}
                            alt={relatedArticle.title}
                            fill
                            className="object-cover rounded-xl"
                          />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white text-sm font-semibold leading-tight line-clamp-2 group-hover:text-violet-100 transition-colors">
                          {relatedArticle.title}
                        </h3>
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-cyan-200/60 text-xs">
                            {relatedArticle.author || relatedArticle.source?.name}
                          </p>
                          <p className="text-cyan-200/60 text-xs">
                            {formatTimeAgo(relatedArticle.publishedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
