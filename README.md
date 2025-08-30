# Abhay Jadli - Portfolio Website

A world-class, immersive portfolio website showcasing Abhay Jadli's expertise in Data Engineering, AI, and Big Data technologies. Built with cutting-edge web technologies for an unforgettable user experience.

## ✨ Features

- **Interactive 3D Background**: Dynamic particle constellation using React Three Fiber
- **Custom Cursor**: Smooth, interactive cursor with hover effects
- **Staggered Animations**: Dramatic text reveals and smooth transitions using Framer Motion
- **Horizontal Project Scrolling**: Unique scroll-driven horizontal project showcase
- **Infinite Skills Marquee**: Dynamic, continuously scrolling skills display
- **Responsive Design**: Optimized for all devices and screen sizes
- **Dark Theme**: Sophisticated dark color scheme with electric blue accents

## 🚀 Technologies Used

- **Frontend**: React 18 with functional components and modern hooks
- **Build Tool**: Vite for ultra-fast development
- **Styling**: Tailwind CSS with custom dark theme
- **Animations**: Framer Motion for UI animations
- **3D Graphics**: React Three Fiber with Drei helpers
- **Icons**: Custom SVG icons and emojis

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Step 1: Clone and Navigate
```bash
cd portfolio
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```

The website will open automatically at `http://localhost:3000`

### Step 4: Build for Production
```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── App.jsx          # Main application with custom cursor
│   ├── Scene.jsx        # 3D background scene
│   ├── Navbar.jsx       # Floating navigation bar
│   ├── Hero.jsx         # Hero section with text animations
│   ├── About.jsx        # About section with parallax
│   ├── Skills.jsx       # Skills with infinite marquee
│   ├── Projects.jsx     # Project showcase with modals
│   └── Contact.jsx      # Contact section with email copy
├── main.jsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- Primary: Electric Blue (#00BFFF)
- Dark: Near-black (#111111)
- Accent: Secondary accent colors

### Content Updates
- **Personal Information**: Update content in respective component files
- **Projects**: Modify the projects array in `Projects.jsx`
- **Skills**: Update the skills array in `Skills.jsx`
- **Social Links**: Update URLs in `Navbar.jsx` and `Contact.jsx`

### Images
- Replace placeholder images with your own project screenshots
- Update image URLs in the projects data
- Optimize images for web (recommended: 800x600px, WebP format)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Key Features Explained

### 3D Background Scene
The `Scene.jsx` component creates an interactive particle field that:
- Forms a rotating constellation pattern
- Responds to mouse movement for depth effect
- Uses optimized Three.js rendering

### Custom Cursor
Implemented in `App.jsx` with:
- Smooth spring physics for natural movement
- Scale animation on hoverable elements
- Mix-blend-mode for visual effects

### Horizontal Project Scrolling
The `Projects.jsx` component features:
- Scroll-driven horizontal movement
- Interactive project cards with modals
- Smooth animations and transitions

### Skills Marquee
The `Skills.jsx` component includes:
- Three rows of continuously scrolling skills
- Alternating directions for visual interest
- Hover effects and category organization

## 📱 Responsive Design

The website is fully responsive with:
- Mobile-first approach
- Adaptive layouts for all screen sizes
- Touch-friendly interactions
- Optimized performance on mobile devices

## 🚀 Performance Optimizations

- Lazy loading of components
- Optimized 3D rendering
- Efficient animation handling
- Compressed images and assets
- Modern build optimization with Vite

## 🔗 External Links

- **GitHub**: https://github.com/Abhay929-pr
- **Email**: abhayjadli14@gmail.com
- **LinkedIn**: [Add your LinkedIn URL]

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Support

For questions or support, reach out to abhayjadli14@gmail.com

---

Built with ❤️ using React, Three.js, and modern web technologies.
