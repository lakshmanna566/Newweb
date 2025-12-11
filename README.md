# ALFOX.AI Certificate Verification Portal

A modern, premium, ultra-clean certificate verification website UI for ALFOX.AI with glass-morphism design, neon-white glow effects, and enterprise-grade aesthetics.

## Features

- **Modern Design**: Strict black and white color palette with glass-morphism panels
- **Responsive Layout**: Fully responsive for mobile, tablet, and desktop devices
- **Certificate Search**: Quick and smooth certificate verification with validation
- **Certificate Details**: Two-column layout displaying comprehensive certificate metadata
- **PDF Download**: Generate and download certificates as PDF files
- **Smooth Animations**: Framer Motion micro-interactions for premium feel
- **Accessible Components**: Built with semantic HTML and keyboard navigation
- **Type-Safe**: Full TypeScript implementation for reliability

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) for responsive design
- **Animations**: [Framer Motion](https://www.framer.com/motion/) for smooth interactions
- **PDF Generation**: [jsPDF](https://github.com/parallax/jsPDF) for certificate downloads
- **Development Tools**: ESLint, TypeScript strict mode

## Project Structure

```
.
├── app/
│   ├── page.tsx              # Main certificate search page
│   ├── layout.tsx            # Root layout with metadata
│   └── globals.css           # Global styles and utilities
├── components/
│   ├── Header.tsx            # Header with logo and quote button
│   ├── SearchBar.tsx         # Certificate search input
│   ├── CertificateCard.tsx  # Certificate result card
│   ├── CertificateDetails.tsx # Detailed certificate view
│   └── DownloadPDFButton.tsx # PDF download button
├── types/
│   └── index.ts              # TypeScript type definitions
├── utils/
│   ├── mockData.ts           # Mock certificate data
│   └── pdfGenerator.ts       # PDF generation utility
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── next.config.js            # Next.js configuration
└── postcss.config.js         # PostCSS configuration
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alfoxai-cert-verification
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm start` - Start production server
- `npm run lint` - Run ESLint to check code quality

## Design Features

### Glass-Morphism
- Semi-transparent white panels with backdrop blur effect
- Subtle borders with white at 10-30% opacity
- Hover states with enhanced glow and opacity

### Color Palette
- **Primary**: Pure Black (#000000) and White (#FFFFFF)
- **Secondary**: Light Gray (#CFCFCF) for text
- **Accent**: Neon-white glow effects on interactive elements

### Typography
- **Headlines**: Bold, sharp, white text (#FFFFFF)
- **Secondary Text**: Light gray (#CFCFCF)
- **Large heading**: 3.5rem with tight line-height
- **Subheading**: 1.875rem with 1.2 line-height

### Interactive Elements
- Smooth 300-500ms transitions
- Neon-white glow on hover: `box-shadow: 0 0 30px rgba(255, 255, 255, 0.8)`
- Scale animations on button clicks (95% on press)
- Subtle loading animations with spinning borders

## Components Documentation

### Header
- Displays ALFOX.AI logo and branding
- "Get Quote" button in top right
- Responsive navigation bar with blur effect

### SearchBar
- Input validation with clear placeholder text
- Focus states with enhanced visibility
- Loading state indicator
- Smooth icon animations

### CertificateCard
- Result preview with holder name and certificate ID
- Status badge (Verified/Pending)
- Key dates and description preview
- Interactive hover with glow effect

### CertificateDetails
- Two-column information layout
- Comprehensive metadata display
- Skill badges
- Action buttons (Download, View Contribution, Share)

### DownloadPDFButton
- Generates premium-styled PDF certificates
- Loading state with spinner
- Professional certificate design with border styling
- Secure download to user's device

## Mock Data

The application includes mock certificate data for demonstration. To modify or add certificates, edit `utils/mockData.ts`:

```typescript
{
  id: '1',
  certificateId: 'ALFOX-2024-001-5847',
  holderName: 'Alice Johnson',
  email: 'alice.johnson@example.com',
  program: 'Advanced Machine Learning & AI Fundamentals',
  issuedDate: 'March 15, 2024',
  expiryDate: 'March 15, 2026',
  status: 'verified',
  description: 'Successfully completed...',
  skills: ['Machine Learning', 'Python', 'TensorFlow', ...],
  duration: '12 weeks',
  score: 94,
}
```

## Customization

### Colors
Edit `tailwind.config.js` to customize colors:
```javascript
theme: {
  extend: {
    colors: {
      'light-gray': '#CFCFCF',
      'dark-gray': '#1a1a1a',
    }
  }
}
```

### Animations
Modify animation timings in `app/globals.css` or component files:
```css
transition-duration: 300ms;
```

### Typography
Adjust font sizes and line-heights in `tailwind.config.js`:
```javascript
fontSize: {
  'header': ['3.5rem', { lineHeight: '1.1' }],
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Static pre-rendering for fast load times
- Optimized images and lazy loading
- Code splitting for reduced initial bundle size
- Efficient CSS with Tailwind's purge system
- Minimal runtime dependencies

## Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Other Platforms
The build output is optimized and can be deployed to any Node.js-compatible host:
```bash
npm run build
npm start
```

## Future Enhancements

- Real API integration for certificate verification
- User authentication and dashboard
- Certificate sharing with social media
- Advanced search filters
- Certificate expiry notifications
- Multi-language support
- Dark/Light theme toggle

## Contributing

Contributions are welcome! Please follow these guidelines:
1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit changes (`git commit -m 'Add amazing feature'`)
3. Push to branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License

This project is proprietary and confidential. All rights reserved by ALFOX.AI.

## Support

For support or questions, please contact the ALFOX.AI team.

---

**Built with ❤️ for ALFOX.AI**
