# Sehat Laboratory

A modern, high-performance, fully responsive website for Sehat Laboratory built with Next.js 14 App Router.

## Features

- 🏥 **Modern Design**: Clean, medical/laboratory theme with soft colors (blue, white, green)
- 🎨 **Glassmorphism UI**: Modern UI with glassmorphism effects
- 📱 **Fully Responsive**: Mobile-first responsive design
- 🌙 **Dark Mode**: Toggle between light and dark themes
- ⚡ **Performance**: Optimized for fast loading and smooth interactions
- 🎬 **Animations**: Smooth page transitions and scroll animations with Framer Motion
- 🔍 **SEO Optimized**: Meta tags and proper SEO structure
- 🧭 **Navigation**: Sticky navbar with mobile hamburger menu
- 📧 **Contact Form**: Functional contact form with validation
- 🏆 **Testimonials**: Dynamic testimonial section
- 🛠️ **Services**: Comprehensive service pages with detailed information

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes
- **Language**: TypeScript (strict mode)

## Project Structure

```
sehat-laboratory/
├── app/                    # Next.js App Router
│   ├── about/
│   │   └── page.tsx       # About page
│   ├── contact/
│   │   └── page.tsx       # Contact page
│   ├── services/
│   │   └── page.tsx       # Services page
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/             # Reusable components
│   ├── ContactForm.tsx     # Contact form component
│   ├── Footer.tsx          # Footer component
│   ├── HeroSection.tsx     # Hero section
│   ├── Navbar.tsx          # Navigation bar
│   ├── ServicesSection.tsx  # Services preview
│   └── TestimonialSection.tsx # Testimonials
├── lib/                   # Utility libraries
│   ├── theme-provider.tsx  # Theme context
│   └── theme-toggle.tsx    # Theme toggle component
├── public/                # Static assets
├── package.json           # Dependencies
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
└── README.md             # This file
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sehat-laboratory
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Pages

### Home Page (`/`)
- Hero section with animated background
- Services preview section
- Testimonials with auto-rotating featured testimonial
- Contact form
- Call-to-action sections

### About Page (`/about`)
- Mission and vision
- Company achievements and statistics
- Core values
- Company timeline
- Team information

### Services Page (`/services`)
- Detailed service descriptions
- Pricing information
- Features and benefits
- Preparation requirements
- Custom package options

### Contact Page (`/contact`)
- Contact information
- Interactive map (placeholder)
- Contact form
- FAQ section
- Quick contact options

## Components

### Navbar
- Sticky navigation with scroll effects
- Mobile-responsive hamburger menu
- Dark mode toggle
- Smooth scroll navigation

### Footer
- Company information
- Quick links
- Social media links
- Contact details

### HeroSection
- Animated background elements
- Feature highlights
- Statistics display
- Call-to-action buttons

### ServicesSection
- Service cards with hover effects
- Pricing information
- Booking integration
- Trust indicators

### TestimonialSection
- Auto-rotating featured testimonial
- Grid of all testimonials
- Rating display
- Statistics section

### ContactForm
- Form validation
- Service selection
- Success/error states
- Loading states

## Styling

### Color Scheme
- **Primary**: Blue (#3b82f6)
- **Secondary**: Green (#22c55e)
- **Neutral**: Gray scale
- **Background**: White/Light gray (light), Dark gray (dark mode)

### Design Features
- Glassmorphism effects
- Smooth transitions
- Hover states
- Mobile-first responsive design
- Dark mode support

## Performance Optimizations

- Dynamic imports for components
- Optimized images with next/image
- Lazy loading for heavy components
- Efficient animations with Framer Motion
- SEO meta tags for all pages
- Fast loading times

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Contact

For any questions or support, please contact:
- Email: info@sehatlab.com
- Phone: +1 234 567 8900
