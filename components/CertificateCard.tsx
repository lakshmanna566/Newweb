'use client'

import { motion } from 'framer-motion'
import { Certificate } from '@/types'

interface CertificateCardProps {
  certificate: Certificate
  onClick: () => void
  index?: number
}

export function CertificateCard({ certificate, onClick, index = 0 }: CertificateCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="glass-panel-interactive p-6 cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="heading-3 mb-1">{certificate.holderName}</h3>
          <p className="subtext text-sm">ID: {certificate.certificateId}</p>
        </div>
        <div className="px-3 py-1 rounded-full bg-white/10 border border-white/20">
          <p className="text-xs font-semibold text-white">
            {certificate.status === 'verified' ? '✓ Verified' : 'Pending'}
          </p>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center">
          <p className="subtext-sm">Issued Date</p>
          <p className="text-white text-sm font-medium">{certificate.issuedDate}</p>
        </div>
        <div className="h-px bg-gradient-to-r from-white/0 via-white/10 to-white/0"></div>
        <div className="flex justify-between items-center">
          <p className="subtext-sm">Expiry Date</p>
          <p className="text-white text-sm font-medium">{certificate.expiryDate}</p>
        </div>
      </div>

      <p className="subtext text-sm line-clamp-2 mb-4">{certificate.description}</p>

      <div className="pt-4 border-t border-white/10">
        <p className="text-xs text-light-gray group-hover:text-white transition-colors duration-300">
          Click to view details →
        </p>
      </div>
    </motion.div>
  )
}
