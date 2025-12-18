# Rishi Babu - Portfolio Website

A modern, interactive portfolio website built with Angular and Tailwind CSS.

![Portfolio Preview](src/assets/images/profile.jpg)

## ✨ Features

- 🎨 **Dark/Light Theme Toggle** - Smooth theme switching with localStorage persistence
- 🎬 **Smooth Animations** - Typing effects, scroll-triggered animations, and hover effects
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- 🎯 **Modern Design** - Glassmorphism effects, gradient text, and clean UI
- 🚀 **SEO Optimized** - Meta tags and Open Graph integration
- ⚡ **Fast Performance** - Built with Angular for optimal speed

## 🛠️ Technologies

- **Angular** - Frontend framework
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Google Fonts** - Poppins typography
- **CSS Variables** - Dynamic theming

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
ng serve

# Open browser to http://localhost:4200
```

### Build for Production

```bash
# Create production build
ng build --configuration production

# Output will be in dist/ directory
```

## 📁 Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── theme-toggle/    # Dark/Light theme switcher
│   │   ├── navbar/          # Navigation with scroll effects
│   │   ├── hero/            # Hero section with typing animation
│   │   ├── about/           # About section with profile
│   │   ├── skills/          # Skills grid with animations
│   │   ├── projects/        # Project showcase
│   │   └── contact/         # Contact form
│   ├── services/
│   │   └── theme.service.ts # Theme management
│   └── app.component.ts     # Main app component
├── assets/
│   └── images/              # Images and media
├── styles.css               # Global styles
└── index.html               # HTML entry point
```

## 🎨 Customization

### Update Personal Information

Edit the component files to update:
- **Hero Section**: `src/app/components/hero/hero.component.ts`
- **About Section**: `src/app/components/about/about.component.html`
- **Skills**: `src/app/components/skills/skills.component.ts`
- **Projects**: `src/app/components/projects/projects.component.ts`

### Change Theme Colors

Edit `tailwind.config.js` and `src/styles.css` to customize colors:

```javascript
// tailwind.config.js
colors: {
  dark: {
    bg: '#0D1117',
    text: '#E6EDF3',
    accent: '#58A6FF',
  },
  light: {
    bg: '#F6F8FA',
    text: '#1F2328',
    accent: '#0969DA',
  },
}
```

## 📝 Sections

1. **Home** - Hero section with animated typing effect
2. **About** - Professional bio and experience
3. **Skills** - Technology stack and expertise
4. **Projects** - Featured projects with details
5. **Contact** - Contact form and information

## 🌐 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

1. Connect your GitHub repository
2. Set build command: `ng build --configuration production`
3. Set publish directory: `dist/portfolio/browser`

### GitHub Pages

```bash
ng build --configuration production --base-href /portfolio/
npx angular-cli-ghpages --dir=dist/portfolio/browser
```

## 📧 Contact

- **Email**: rishibabusoftwaredeveloper@gmail.com
- **Phone**: 9360443341
- **LinkedIn**: [linkedin.com/in/rishibabusoftwaredeveloper](https://www.linkedin.com/in/rishibabusoftwaredeveloper/)

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using Angular and Tailwind CSS
