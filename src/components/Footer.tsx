"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { 
  Github, 
  Linkedin, 
  Moon, 
  Sun, 
  ArrowUp,
  ChevronUp
} from 'lucide-react'
import { useTheme } from 'next-themes'

export default function Footer() {
  const { theme, setTheme } = useTheme()

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-6 py-8">
        {/* Mobile Layout */}
        <div className="flex flex-col space-y-6 md:hidden">
          {/* Brand and Copyright */}
          <div className="text-center">
            <p className="text-sm font-medium text-foreground mb-1">
              Built with care
            </p>
            <p className="text-xs text-muted-foreground">
              © 2024 All rights reserved
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted-foreground hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
          </div>

          {/* Quick Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </a>
            <a
              href="/accessibility"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Accessibility
            </a>
          </div>

          {/* Theme Toggle and Back to Top */}
          <div className="flex justify-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="text-muted-foreground hover:text-foreground"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronUp className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Left Section: Brand and Copyright */}
          <div className="flex items-center space-x-6">
            <div>
              <p className="text-sm font-medium text-foreground">
                Built with care
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                © 2024 All rights reserved
              </p>
            </div>
          </div>

          {/* Center Section: Quick Links */}
          <div className="flex items-center space-x-8">
            <a
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </a>
            <a
              href="/accessibility"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Accessibility
            </a>
          </div>

          {/* Right Section: Social, Theme Toggle, and Back to Top */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="text-muted-foreground hover:text-foreground"
              >
                <Github className="h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="text-muted-foreground hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </Button>
            <div className="w-px h-4 bg-border mx-2" />
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="text-muted-foreground hover:text-foreground"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="text-muted-foreground hover:text-foreground"
            >
              <ChevronUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}