# ALFOX.AI Certificate Verification - Setup Guide

## Quick Start

### Prerequisites
- Node.js 18.0 or higher
- npm 9.0 or higher (or yarn 3.0+)
- Git

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd alfoxai-cert-verification
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Development Workflow

### Available Commands

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code and check types
npm run lint
```

### Project Structure

```
alfoxai-cert-verification/
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout component
│   ├── page.tsx                 # Main certificate search page
│   └── globals.css              # Global styles and CSS utilities
├── components/                   # Reusable React components
│   ├── Header.tsx               # Header with logo and navigation
│   ├── SearchBar.tsx            # Certificate search input
│   ├── CertificateCard.tsx      # Certificate result card
│   ├── CertificateDetails.tsx   # Detailed certificate view
│   └── DownloadPDFButton.tsx    # PDF download functionality
├── types/                        # TypeScript type definitions
│   └── index.ts                 # All shared types
├── utils/                        # Utility functions
│   ├── mockData.ts              # Mock certificate data
│   └── pdfGenerator.ts          # PDF generation utility
├── public/                       # Static assets (if needed)
├── .eslintrc.json               # ESLint configuration
├── .prettierrc                   # Prettier formatting config
├── tailwind.config.js           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.js               # Next.js configuration
├── postcss.config.js            # PostCSS configuration
└── package.json                 # Project dependencies

```

## Key Features & How They Work

### Certificate Search

Located in `app/page.tsx`:
- Users enter a certificate ID or holder name
- Search query is processed against mock data in `utils/mockData.ts`
- Results are displayed as cards with key information
- Clicking a card shows detailed certificate information

### Mock Data

Edit `utils/mockData.ts` to add/modify certificates:

```typescript
export const mockCertificates: Certificate[] = [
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
    skills: ['Machine Learning', 'Python', 'TensorFlow'],
    duration: '12 weeks',
    score: 94,
  },
  // Add more certificates...
]
```

### PDF Generation

The `DownloadPDFButton` component (`components/DownloadPDFButton.tsx`) handles PDF downloads:

1. Click "Download Certificate (PDF)"
2. `pdfGenerator.ts` creates a jsPDF document with:
   - Premium black background with white borders
   - Certificate title and ALFOX.AI branding
   - Holder information and credentials
   - Certificate verification code
3. PDF is automatically downloaded to user's device

To customize the PDF layout, edit `utils/pdfGenerator.ts`:

```typescript
export async function generateCertificatePDF(certificate: Certificate) {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  })
  
  // Customize PDF content here
  // Add your branding, adjust fonts, colors, spacing, etc.
  
  pdf.save(`${certificate.holderName.replace(/\s+/g, '_')}_Certificate.pdf`)
}
```

### Component Architecture

#### Header Component
- Displays logo and branding
- "Get Quote" button links to external site
- Fixed positioning for constant visibility
- Responsive design collapses on mobile

#### SearchBar Component
- Controlled input with validation
- Real-time focus states
- Search icon and button
- Loading state during search

#### CertificateCard Component
- Displays certificate summary
- Status badge (Verified/Pending)
- Clickable to view details
- Smooth hover animations

#### CertificateDetails Component
- Two-column layout for information
- Skill badges
- Action buttons (Download, View Contribution, Share)
- Back navigation to results

## Styling & Customization

### Tailwind CSS Configuration

The project uses Tailwind CSS with custom configuration in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      'light-gray': '#CFCFCF',
    },
    backdropBlur: {
      'glass': '12px',
    },
    boxShadow: {
      'neon-glow': '0 0 20px rgba(255, 255, 255, 0.5)...',
    },
  },
}
```

### Global CSS Classes

Common utility classes defined in `app/globals.css`:

```css
/* Glass-morphism panels */
.glass-panel { }          /* Base glass panel */
.glass-panel:hover { }    /* Hover state with glow */
.glass-panel-interactive { } /* Clickable glass panel */

/* Typography */
.heading-1 { }            /* Main heading (3.5rem) */
.heading-2 { }            /* Subheading (1.875rem) */
.heading-3 { }            /* Section heading (1.5rem) */
.subtext { }              /* Light gray text */
.subtext-sm { }           /* Small light gray text */

/* Buttons */
.btn-primary { }          /* Solid white button */
.btn-secondary { }        /* Glass button */
.btn-ghost { }            /* Text-only button */

/* Form elements */
.input-field { }          /* Styled input with focus states */
```

### Creating New Components

When adding new components:

1. Create file in `components/` directory
2. Use TypeScript with proper typing
3. Import from `@/types` for shared types
4. Use Tailwind classes and global CSS utilities
5. Add Framer Motion for animations
6. Export as named export

Example:

```typescript
'use client'

import { motion } from 'framer-motion'
import { Certificate } from '@/types'

interface MyComponentProps {
  certificate: Certificate
}

export function MyComponent({ certificate }: MyComponentProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-panel p-6"
    >
      <h3 className="heading-3">{certificate.holderName}</h3>
      <p className="subtext">{certificate.program}</p>
    </motion.div>
  )
}
```

## API Integration (When Ready)

To integrate with a real API:

1. Replace mock data fetch with API call:

```typescript
// In app/page.tsx
const handleSearch = async (query: string) => {
  setIsLoading(true)
  try {
    const response = await fetch(`/api/certificates?q=${query}`)
    const results = await response.json()
    setSearchResults(results.certificates)
  } catch (error) {
    console.error('Search error:', error)
  } finally {
    setIsLoading(false)
  }
}
```

2. Create API route:

```typescript
// app/api/certificates/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')
  
  // Query your database
  const certificates = await db.certificates.search(query)
  
  return Response.json({ certificates })
}
```

## Deployment

### Vercel (Recommended)

1. Connect GitHub repository to Vercel
2. Vercel automatically deploys on push
3. Set environment variables in Vercel dashboard

### Self-Hosted

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `.next` folder to your server

3. Start the production server:
   ```bash
   npm start
   ```

### Environment Variables

Create `.env.local` for development:

```
NEXT_PUBLIC_API_URL=http://localhost:3000
```

Create `.env.production` for production:

```
NEXT_PUBLIC_API_URL=https://alfox-certs.example.com
```

## Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Dependencies not installing
```bash
rm package-lock.json node_modules
npm install
```

### Build failures
```bash
npm run lint         # Check for linting errors
npm run build        # Full production build with type checking
```

### Styles not applying
- Check if Tailwind CSS is properly configured
- Ensure CSS file is imported in `layout.tsx`
- Verify class names follow Tailwind conventions

## Performance Optimization

The project is optimized for:
- Static pre-rendering for fast load times
- Code splitting with Next.js
- Optimized bundle with Tailwind CSS purging
- Lazy loading of components where applicable
- Minimal runtime dependencies

Monitor performance:
```bash
npm run build  # Check bundle size
```

## Browser Testing

Test in the following environments:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Version Control

Working on the `feat-alfoxai-cert-verification-ui` branch:

```bash
# Create feature branch
git checkout -b feat/feature-name

# Commit changes
git commit -m "feat: Add feature description"

# Push to remote
git push origin feat/feature-name
```

## Getting Help

- Check `README.md` for project overview
- Review `DESIGN_GUIDE.md` for design specifications
- Look at component examples in `components/`
- Check `utils/mockData.ts` for data structure examples

## Next Steps

1. ✅ Project is set up and ready to run
2. Review the design guide for styling conventions
3. Customize mock data with real certificate information
4. Integrate with backend API when ready
5. Deploy to production environment

---

**Happy coding!** 🚀
