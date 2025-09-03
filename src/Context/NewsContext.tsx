"use client"

import { createContext, useContext, useState, ReactNode } from 'react'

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

type NewsContextType = {
  articles: Article[]
  setArticles: (articles: Article[]) => void
  getArticleById: (id: string) => Article | undefined
}

const NewsContext = createContext<NewsContextType | undefined>(undefined)

export function NewsProvider({ children }: { children: ReactNode }) {
  const [articles, setArticles] = useState<Article[]>([])

  const getArticleById = (id: string) => {
    return articles.find((article, index) => 
      article._id === id || index.toString() === id
    )
  }

  return (
    <NewsContext.Provider value={{ articles, setArticles, getArticleById }}>
      {children}
    </NewsContext.Provider>
  )
}

export function useNews() {
  const context = useContext(NewsContext)
  if (context === undefined) {
    throw new Error('useNews must be used within a NewsProvider')
  }
  return context
}