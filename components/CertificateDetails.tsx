'use client'

import { motion } from 'framer-motion'
import { Certificate } from '@/types'
import { DownloadPDFButton } from './DownloadPDFButton'

interface CertificateDetailsProps {
  certificate: Certificate
  onBack: () => void
}

export function CertificateDetails({ certificate, onBack }: CertificateDetailsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-light-gray hover:text-white transition-colors duration-300 group"
      >
        <svg
          className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Left Column */}
        <div className="glass-panel p-8">
          <h2 className="heading-2 mb-6">Certificate Information</h2>

          <div className="space-y-6">
            {/* Certificate ID */}
            <div>
              <p className="subtext-sm mb-2">Certificate ID</p>
              <p className="text-white text-lg font-medium break-all">
                {certificate.certificateId}
              </p>
            </div>

            {/* Holder Name */}
            <div>
              <p className="subtext-sm mb-2">Holder Name</p>
              <p className="text-white text-lg font-medium">{certificate.holderName}</p>
            </div>

            {/* Email */}
            <div>
              <p className="subtext-sm mb-2">Email Address</p>
              <p className="text-white text-lg font-medium">{certificate.email}</p>
            </div>

            {/* Program */}
            <div>
              <p className="subtext-sm mb-2">Program / Course</p>
              <p className="text-white text-lg font-medium">{certificate.program}</p>
            </div>

            {/* Status */}
            <div>
              <p className="subtext-sm mb-2">Verification Status</p>
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${
                  certificate.status === 'verified' ? 'bg-green-400' : 'bg-yellow-400'
                }`}></div>
                <p className="text-white text-lg font-medium capitalize">
                  {certificate.status === 'verified' ? 'Verified ✓' : 'Pending Review'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="glass-panel p-8">
          <h2 className="heading-2 mb-6">Dates & Duration</h2>

          <div className="space-y-6">
            {/* Issued Date */}
            <div>
              <p className="subtext-sm mb-2">Issued Date</p>
              <p className="text-white text-lg font-medium">{certificate.issuedDate}</p>
            </div>

            {/* Expiry Date */}
            <div>
              <p className="subtext-sm mb-2">Expiry Date</p>
              <p className="text-white text-lg font-medium">{certificate.expiryDate}</p>
            </div>

            {/* Duration */}
            <div>
              <p className="subtext-sm mb-2">Course Duration</p>
              <p className="text-white text-lg font-medium">{certificate.duration}</p>
            </div>

            {/* Skills */}
            <div>
              <p className="subtext-sm mb-2">Key Skills Acquired</p>
              <div className="flex flex-wrap gap-2">
                {certificate.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sm text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Score */}
            <div>
              <p className="subtext-sm mb-2">Final Score</p>
              <div className="flex items-center gap-3">
                <p className="text-white text-2xl font-bold">{certificate.score}%</p>
                <p className="text-light-gray">/ 100</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="glass-panel p-8 mb-8">
        <h3 className="heading-3 mb-4">Description</h3>
        <p className="subtext leading-relaxed">{certificate.description}</p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <DownloadPDFButton certificate={certificate} className="flex-1" />
        <button className="btn-secondary flex-1">
          View Contribution
        </button>
        <button className="btn-ghost flex-1">
          Share Certificate
        </button>
      </div>
    </motion.div>
  )
}
