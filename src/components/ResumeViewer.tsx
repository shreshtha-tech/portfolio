"use client"

import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Progress } from '@/components/ui/progress'
import { FileText, Download, Eye, ChevronLeft, ChevronRight, Printer, X, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface ResumeViewerProps {
  className?: string
  resumeId?: string
}

interface DownloadState {
  isLoading: boolean
  progress: number
}

interface ViewerState {
  isOpen: boolean
  isLoading: boolean
  currentPage: number
  totalPages: number
  pdfUrl: string | null
}

export default function ResumeViewer({ className = '', resumeId = 'default' }: ResumeViewerProps) {
  const [downloadState, setDownloadState] = useState<DownloadState>({
    isLoading: false,
    progress: 0
  })
  
  const [viewerState, setViewerState] = useState<ViewerState>({
    isOpen: false,
    isLoading: false,
    currentPage: 1,
    totalPages: 1,
    pdfUrl: null
  })

  // Honeypot field for security
  const [honeypot, setHoneypot] = useState('')

  const handleSecureDownload = useCallback(async () => {
    if (honeypot) {
      toast.error('Invalid request detected')
      return
    }

    setDownloadState({ isLoading: true, progress: 0 })

    try {
      // Simulate progress
      const progressInterval = setInterval(() => {
        setDownloadState(prev => ({
          ...prev,
          progress: Math.min(prev.progress + 10, 90)
        }))
      }, 200)

      // Request secure download link
      const response = await fetch('/api/resume/download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeId })
      })

      clearInterval(progressInterval)

      if (!response.ok) {
        if (response.status === 429) {
          toast.error('Too many requests. Please wait before trying again.')
          return
        }
        throw new Error('Failed to generate download link')
      }

      const { downloadUrl, expiresIn } = await response.json()
      
      setDownloadState({ isLoading: false, progress: 100 })
      
      // Create temporary download link
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = 'resume.pdf'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      toast.success(`Resume downloaded successfully (link expires in ${expiresIn} minutes)`)
    } catch (error) {
      console.error('Download failed:', error)
      toast.error('Failed to download resume. Please try again.')
    } finally {
      setDownloadState({ isLoading: false, progress: 0 })
    }
  }, [resumeId, honeypot])

  const handleOpenViewer = useCallback(async () => {
    if (honeypot) {
      toast.error('Invalid request detected')
      return
    }

    setViewerState(prev => ({ ...prev, isOpen: true, isLoading: true }))

    try {
      // Request secure view link
      const response = await fetch('/api/resume/view', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeId })
      })

      if (!response.ok) {
        if (response.status === 429) {
          toast.error('Too many requests. Please wait before trying again.')
          setViewerState(prev => ({ ...prev, isOpen: false, isLoading: false }))
          return
        }
        throw new Error('Failed to load resume')
      }

      const { viewUrl, totalPages } = await response.json()
      
      setViewerState(prev => ({
        ...prev,
        isLoading: false,
        pdfUrl: viewUrl,
        totalPages: totalPages || 1,
        currentPage: 1
      }))
    } catch (error) {
      console.error('Viewer failed:', error)
      toast.error('Failed to load resume viewer. Please try again.')
      setViewerState(prev => ({ ...prev, isOpen: false, isLoading: false }))
    }
  }, [resumeId, honeypot])

  const handleCloseViewer = useCallback(() => {
    setViewerState({
      isOpen: false,
      isLoading: false,
      currentPage: 1,
      totalPages: 1,
      pdfUrl: null
    })
  }, [])

  const handlePrint = useCallback(() => {
    if (viewerState.pdfUrl) {
      const printWindow = window.open(viewerState.pdfUrl, '_blank')
      printWindow?.addEventListener('load', () => {
        printWindow.print()
      })
    }
  }, [viewerState.pdfUrl])

  const handlePreviousPage = useCallback(() => {
    setViewerState(prev => ({
      ...prev,
      currentPage: Math.max(1, prev.currentPage - 1)
    }))
  }, [])

  const handleNextPage = useCallback(() => {
    setViewerState(prev => ({
      ...prev,
      currentPage: Math.min(prev.totalPages, prev.currentPage + 1)
    }))
  }, [])

  // Keyboard navigation in viewer
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!viewerState.isOpen) return
    
    switch (e.key) {
      case 'ArrowLeft':
        e.preventDefault()
        handlePreviousPage()
        break
      case 'ArrowRight':
        e.preventDefault()
        handleNextPage()
        break
      case 'Escape':
        e.preventDefault()
        handleCloseViewer()
        break
      case 'p':
      case 'P':
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault()
          handlePrint()
        }
        break
    }
  }, [viewerState.isOpen, handlePreviousPage, handleNextPage, handleCloseViewer, handlePrint])

  return (
    <div className={`bg-card rounded-lg border p-6 ${className}`}>
      {/* Honeypot field - hidden from users */}
      <input
        type="text"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        style={{ display: 'none' }}
        tabIndex={-1}
        aria-hidden="true"
      />

      {/* Preview thumbnail */}
      <div className="mb-4">
        <div className="aspect-[8.5/11] w-32 bg-muted rounded border-2 border-dashed border-border flex items-center justify-center mb-3">
          <FileText className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">Resume Preview</p>
      </div>

      {/* Action buttons */}
      <div className="space-y-3">
        <Button
          onClick={handleOpenViewer}
          variant="outline"
          className="w-full justify-start"
          disabled={downloadState.isLoading}
        >
          <Eye className="h-4 w-4 mr-2" />
          Open Resume
        </Button>

        <Button
          onClick={handleSecureDownload}
          className="w-full justify-start"
          disabled={downloadState.isLoading}
        >
          {downloadState.isLoading ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Download className="h-4 w-4 mr-2" />
          )}
          Download Securely
        </Button>

        {/* Download progress */}
        {downloadState.isLoading && (
          <div className="space-y-2">
            <Progress value={downloadState.progress} className="h-2" />
            <p className="text-xs text-muted-foreground text-center">
              Generating secure download link...
            </p>
          </div>
        )}
      </div>

      {/* PDF Viewer Modal */}
      <Dialog open={viewerState.isOpen} onOpenChange={handleCloseViewer}>
        <DialogContent 
          className="max-w-4xl h-[90vh] p-0"
          onKeyDown={handleKeyDown}
          aria-label="Resume Viewer"
        >
          <DialogHeader className="p-4 border-b">
            <div className="flex items-center justify-between">
              <DialogTitle>Resume Viewer</DialogTitle>
              <div className="flex items-center gap-2">
                {viewerState.totalPages > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handlePreviousPage}
                      disabled={viewerState.currentPage <= 1}
                      aria-label="Previous page"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground px-2">
                      {viewerState.currentPage} of {viewerState.totalPages}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleNextPage}
                      disabled={viewerState.currentPage >= viewerState.totalPages}
                      aria-label="Next page"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handlePrint}
                  disabled={!viewerState.pdfUrl}
                  aria-label="Print resume"
                >
                  <Printer className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCloseViewer}
                  aria-label="Close viewer"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          <div className="flex-1 p-4">
            {viewerState.isLoading ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Loading resume...</p>
                </div>
              </div>
            ) : viewerState.pdfUrl ? (
              <div className="h-full">
                <iframe
                  src={`${viewerState.pdfUrl}#page=${viewerState.currentPage}&toolbar=0&navpanes=0`}
                  className="w-full h-full border rounded"
                  title="Resume PDF Viewer"
                />
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground">Failed to load resume</p>
              </div>
            )}
          </div>

          {/* Keyboard shortcuts hint */}
          <div className="px-4 py-2 border-t bg-muted/50">
            <p className="text-xs text-muted-foreground text-center">
              Use ← → arrow keys to navigate pages, Ctrl+P to print, Esc to close
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}