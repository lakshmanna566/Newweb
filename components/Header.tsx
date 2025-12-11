'use client'

import { motion } from 'framer-motion'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-glass bg-black/50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2"
        >
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-white">
            <span className="text-black font-bold text-xl">A</span>
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">ALFOX.AI</h1>
            <p className="text-xs text-light-gray">Certificate Verification</p>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="btn-primary"
          onClick={() => window.open('https://alfox.ai/quote', '_blank')}
        >
          Get Quote
        </motion.button>
      </div>
    </header>
  )
}
