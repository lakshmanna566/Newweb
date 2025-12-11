'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Header } from '@/components/Header'
import { SearchBar } from '@/components/SearchBar'
import { CertificateCard } from '@/components/CertificateCard'
import { CertificateDetails } from '@/components/CertificateDetails'
import { Certificate } from '@/types'
import { searchCertificates } from '@/utils/mockData'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<Certificate[]>([])
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setIsLoading(true)
    setSelectedCertificate(null)

    // Simulate API delay
    setTimeout(() => {
      const results = searchCertificates(query)
      setSearchResults(results)
      setHasSearched(true)
      setIsLoading(false)
    }, 600)
  }

  const handleBack = () => {
    setSelectedCertificate(null)
  }

  return (
    <main className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {selectedCertificate ? (
            // Certificate Details View
            <CertificateDetails
              certificate={selectedCertificate}
              onBack={handleBack}
            />
          ) : (
            <>
              {/* Search View */}
              <div className="text-center mb-12">
                <motion.h1
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="heading-1 mb-4"
                >
                  Certificate Verification
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="subtext text-lg mb-8"
                >
                  Verify and view your ALFOX.AI certificates instantly
                </motion.p>
              </div>

              {/* Search Bar */}
              <div className="flex justify-center mb-16">
                <SearchBar onSearch={handleSearch} isLoading={isLoading} />
              </div>

              {/* Results Section */}
              <AnimatePresence mode="wait">
                {hasSearched && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                  >
                    {isLoading ? (
                      // Loading State
                      <div className="flex justify-center items-center py-16">
                        <div className="relative w-12 h-12">
                          <motion.div
                            className="absolute inset-0 rounded-full border-2 border-transparent border-t-white border-r-white"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              ease: 'linear',
                            }}
                          />
                        </div>
                      </div>
                    ) : searchResults.length > 0 ? (
                      // Results Grid
                      <div>
                        <div className="mb-6">
                          <p className="subtext">
                            Found <span className="text-white font-semibold">{searchResults.length}</span> certificate
                            {searchResults.length !== 1 ? 's' : ''} for &quot;<span className="text-white font-semibold">{searchQuery}</span>&quot;
                          </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {searchResults.map((cert, idx) => (
                            <CertificateCard
                              key={cert.id}
                              certificate={cert}
                              onClick={() => setSelectedCertificate(cert)}
                              index={idx}
                            />
                          ))}
                        </div>
                      </div>
                    ) : (
                      // No Results State
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className="text-center py-16"
                      >
                        <div className="mb-6 flex justify-center">
                          <svg
                            className="w-16 h-16 text-light-gray/50"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={1.5}
                              d="M9.172 16.172a4 4 0 015.656 0M9 10a4 4 0 018 0m0 0H5m8 0a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                          </svg>
                        </div>
                        <h3 className="heading-3 mb-2">No Certificates Found</h3>
                        <p className="subtext mb-6">
                          We couldn&apos;t find any certificates matching &quot;<span className="text-white font-semibold">{searchQuery}</span>&quot;
                        </p>
                        <button
                          onClick={() => {
                            setSearchQuery('')
                            setSearchResults([])
                            setHasSearched(false)
                          }}
                          className="btn-secondary"
                        >
                          Try Another Search
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {!hasSearched && (
                  // Initial State
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-center py-16"
                  >
                    <div className="mb-6 flex justify-center">
                      <svg
                        className="w-20 h-20 text-light-gray/30"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    <p className="subtext text-lg">
                      Enter a certificate ID or holder name to get started
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black/30 backdrop-blur-glass py-8 px-4 sm:px-6 lg:px-8 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="subtext text-sm">
            © 2024 ALFOX.AI. All rights reserved. | Certificate verification portal
          </p>
        </div>
      </footer>
    </main>
  )
}
