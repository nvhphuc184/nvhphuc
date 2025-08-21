"use client"

import { useEffect, useState } from "react"

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto"></div>
        </div>
        <h2 className="text-2xl font-bold font-serif mb-2">
          <span className="gradient-text">Nguyễn Văn Hoàng Phúc</span>
        </h2>
        <p className="text-muted-foreground animate-pulse">Đang tải portfolio...</p>
      </div>
    </div>
  )
}
