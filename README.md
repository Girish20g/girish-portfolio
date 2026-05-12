# Girish Gaba - Portfolio Website

A modern, responsive portfolio website showcasing professional experience, projects, and skills. Built with Next.js 14, TypeScript, Tailwind CSS, and deployed on Vercel.

**Live Demo:** [girishgaba.dev](https://girishgaba.dev)

---

## 🚀 Features

- **Dark/Light Theme Support** - Toggle between dark and light modes with `next-themes`
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Framer Motion for elegant page transitions
- **Contact Form** - Email integration with Resend API
- **Custom Cursor** - Interactive custom cursor component
- **Performance Optimized** - Next.js image optimization and code splitting
- **SEO Friendly** - Proper meta tags and semantic HTML
- **TypeScript** - Full type safety for better code reliability

---

## 📁 Project Structure

```
├── app/
│   ├── api/contact/route.ts          # Contact form API endpoint
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Home page
│   ├── globals.css                   # Global styles
│   └── fonts/                        # Custom fonts
├── components/
│   ├── layout/                       # Layout components (Navbar, Footer)
│   ├── sections/                     # Page sections (Hero, About, etc.)
│   ├── theme/                        # Theme provider & toggle
│   └── ui/                           # Reusable UI components
├── lib/
│   ├── data.ts                       # Portfolio content & data
│   └── utils.ts                      # Utility functions
├── types/
│   └── index.ts                      # TypeScript type definitions
├── public/                           # Static assets
├── tailwind.config.ts                # Tailwind configuration
├── next.config.js                    # Next.js configuration
└── vercel.json                       # Vercel deployment config
```

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4
- **Animations:** Framer Motion 12
- **Icons:** Lucide React 1.14
- **Theme:** next-themes 0.4

### Backend/Services
- **API:** Next.js API Routes
- **Email Service:** Resend API
- **Notifications:** Sonner (Toast notifications)

### Development Tools
- **Linting:** ESLint with Next.js config
- **Package Manager:** npm
- **Build Tool:** Next.js built-in bundler
- **Testing:** Jest & Cypress ready

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Girish20g/girish-portfolio.git
   cd girish-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add the following variables:
   ```env
   RESEND_API_KEY=your_resend_api_key
   CONTACT_EMAIL=your.email@example.com
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```
   
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📝 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Email service
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxx
CONTACT_EMAIL=your-email@example.com
```

**Note:** Get your Resend API key from [resend.com](https://resend.com)

---

## 🎨 Customization

### Update Portfolio Content
Edit `lib/data.ts` to update:
- Personal information & contact details
- About section and fun facts
- Skills and tech stack
- Work experience
- Projects showcase
- Education
- Certifications

### Update Resume
Place your resume PDF in `public/resume.pdf`

### Update Profile Photo
Replace or update photo in `public/photo.jpg`

### Theme Customization
Edit `tailwind.config.ts` to customize colors, fonts, and spacing.

---

## 🚀 Deployment on Vercel

This project is optimized for deployment on Vercel. The `vercel.json` configuration includes:
- Region: Mumbai (bom1) for faster responses in India
- Framework: Next.js with automatic optimization
- Build command: `npm run build`

### Deployment Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "chore: prepare portfolio for deployment"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js and configure build settings
   - Add environment variables in "Settings" → "Environment Variables"
   - Click "Deploy"

3. **Connect Custom Domain** (Optional)
   - In Vercel dashboard, go to "Settings" → "Domains"
   - Add your domain and follow DNS configuration

4. **Enable Automatic Deployments**
   - Vercel automatically deploys on every push to main branch
   - Preview deployments for pull requests

---

## 🔧 Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Create production build
npm start        # Start production server
npm run lint     # Run ESLint
```

---

## 📧 Contact Form Integration

The contact form uses **Resend API** for email delivery:

1. **Sign up at [resend.com](https://resend.com)** (free tier available)
2. **Get API Key** from dashboard
3. **Set environment variables** (see above)
4. **Verify sending domain** (for production - until then, use default)

**Note:** On Resend free tier, emails are sent from `onboarding@resend.dev`. To use your domain, upgrade or verify the domain.

---

## 🔒 Security

- **Security Headers:** Implemented via Next.js config
  - X-Content-Type-Options
  - X-Frame-Options
  - X-XSS-Protection
- **Environment Variables:** Sensitive data kept in `.env.local`
- **API Validation:** Form input validation in contact endpoint
- **TypeScript:** Type safety prevents runtime errors

---

## 📊 Performance Optimizations

- ✅ Image optimization with Next.js `Image` component
- ✅ Code splitting and lazy loading
- ✅ CSS-in-JS with Tailwind for minimal bundle size
- ✅ Server-side rendering (SSR) where beneficial
- ✅ Static generation for fast page loads

---

## 🤝 Contributing

This is a personal portfolio, but feel free to fork and customize for your own use!

---

## 📄 License

This project is open source and available under the MIT License.

---

## 💡 Tips & Best Practices

1. **Before Deployment:**
   - Test contact form with real Resend API key
   - Verify all social media links are correct
   - Check responsive design on mobile/tablet
   - Test theme toggle functionality

2. **After Deployment:**
   - Monitor Vercel analytics
   - Set up email notifications for form submissions
   - Regularly update portfolio content
   - Keep dependencies updated: `npm outdated`

3. **SEO Tips:**
   - Update meta tags in `app/layout.tsx`
   - Add Open Graph images for social sharing
   - Submit sitemap to Google Search Console
   - Monitor Google Analytics

---

## 🐛 Troubleshooting

**Contact form not sending emails?**
- Verify `RESEND_API_KEY` is set correctly
- Check Resend dashboard for errors
- Ensure sender domain is verified (for production)

**Theme not persisting?**
- Clear browser cache/localStorage
- Check `next-themes` configuration

**Build fails on Vercel?**
- Check Vercel build logs
- Ensure all environment variables are set
- Verify Node.js version compatibility (18+)

---

## 📞 Contact

- **Email:** girishgaba.dev@gmail.com
- **LinkedIn:** [girish-gaba](https://linkedin.com/in/girish-gaba)
- **GitHub:** [Girish20g](https://github.com/Girish20g)

---

**Made with ❤️ by Girish Gaba**
