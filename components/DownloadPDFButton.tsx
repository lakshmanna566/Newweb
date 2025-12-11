'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Certificate } from '@/types'
import { generateCertificatePDF } from '@/utils/pdfGenerator'

interface DownloadPDFButtonProps {
  certificate: Certificate
  className?: string
}

export function DownloadPDFButton({ certificate, className = '' }: DownloadPDFButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleDownload = async () => {
    setIsLoading(true)
    try {
      await generateCertificatePDF(certificate)
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleDownload}
      disabled={isLoading}
      className={`btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${className}`}
    >
      <svg
        className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
        />
      </svg>
      {isLoading ? 'Generating PDF...' : 'Download Certificate (PDF)'}
    </motion.button>
  )
}
