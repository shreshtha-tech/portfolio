"use client"

import { Toaster } from "sonner"
import { useEffect, useState } from "react"

interface ToasterProviderProps {
  quietMode?: boolean
}

export default function ToasterProvider({ quietMode = false }: ToasterProviderProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Check for reduced motion preference
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
      setPrefersReducedMotion(mediaQuery.matches)

      const handleMotionChange = (e: MediaQueryListEvent) => {
        setPrefersReducedMotion(e.matches)
      }

      mediaQuery.addEventListener("change", handleMotionChange)

      // Check for dark theme
      const darkMediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
      const htmlElement = document.documentElement
      
      const updateTheme = () => {
        const isDarkMode = htmlElement.classList.contains("dark") || 
                          (!htmlElement.classList.contains("light") && darkMediaQuery.matches)
        setIsDark(isDarkMode)
      }

      updateTheme()

      // Watch for theme changes
      const observer = new MutationObserver(updateTheme)
      observer.observe(htmlElement, { 
        attributes: true, 
        attributeFilter: ["class"] 
      })

      darkMediaQuery.addEventListener("change", updateTheme)

      return () => {
        mediaQuery.removeEventListener("change", handleMotionChange)
        darkMediaQuery.removeEventListener("change", updateTheme)
        observer.disconnect()
      }
    }
  }, [])

  if (quietMode) {
    return null
  }

  return (
    <Toaster
      position="top-right"
      expand={true}
      richColors={false}
      closeButton={true}
      duration={4000}
      gap={8}
      offset={16}
      pauseWhenPageIsHidden={true}
      visibleToasts={3}
      theme={isDark ? "dark" : "light"}
      toastOptions={{
        style: {
          background: isDark ? "hsl(var(--card))" : "hsl(var(--card))",
          color: isDark ? "hsl(var(--card-foreground))" : "hsl(var(--card-foreground))",
          border: `1px solid ${isDark ? "hsl(var(--border))" : "hsl(var(--border))"}`,
          borderRadius: "var(--radius-md)",
          fontSize: "14px",
          fontFamily: "var(--font-sans)",
          fontWeight: "400",
          lineHeight: "1.4",
          padding: "12px 16px",
          boxShadow: isDark 
            ? "0 4px 12px rgba(0, 0, 0, 0.15), 0 2px 4px rgba(0, 0, 0, 0.1)"
            : "0 4px 12px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.05)",
        },
        className: "font-sans",
        descriptionClassName: "text-muted-foreground text-sm",
        actionButtonStyle: {
          background: "hsl(var(--primary))",
          color: "hsl(var(--primary-foreground))",
          border: "none",
          borderRadius: "var(--radius-sm)",
          padding: "6px 12px",
          fontSize: "13px",
          fontWeight: "500",
          cursor: "pointer",
        },
        cancelButtonStyle: {
          background: "hsl(var(--secondary))",
          color: "hsl(var(--secondary-foreground))",
          border: "none",
          borderRadius: "var(--radius-sm)",
          padding: "6px 12px",
          fontSize: "13px",
          fontWeight: "500",
          cursor: "pointer",
        },
        duration: 4000,
        unstyled: false,
      }}
      invert={false}
      hotkey={["mod+shift+l"]}
      loadingIcon={
        <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
      }
      icons={{
        success: (
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        ),
        error: (
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 text-red-600">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        ),
        info: (
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-100 text-blue-600">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        ),
        warning: (
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-yellow-100 text-yellow-600">
            <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        ),
        loading: (
          <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
        ),
      }}
      cn={(classes) => classes}
      dir="ltr"
    />
  )
}