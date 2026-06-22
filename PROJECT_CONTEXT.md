# Gym Site Project Context

**Last Updated:** June 21, 2026  
**Project Name:** gym-site  
**Brand:** AB Fitness First

---

## Tech Stack

- **Framework:** React (JavaScript)
- **Styling:** Tailwind CSS (configured with @layer directives)
- **UI Components:** shadcn/ui (Card, Button, Badge, Separator)
- **CSS:** Custom CSS in `src/index.css` with dark theme
- **Path Alias:** `@/*` configured in `jsconfig.json` (baseUrl: "src")

---

## Project Structure

```
gym-site/
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation with "AB FITNESS FIRST" branding
│   │   ├── Hero.js            # Landing section with stats and CTAs
│   │   ├── About.js           # About section with features list
│   │   ├── Classes.js         # Class cards grid with images
│   │   ├── WhyChooseUs.js     # Benefits section
│   │   ├── Membership.js      # Pricing cards
│   │   ├── Trainers.js        # Trainer profiles
│   │   ├── Gallery.js         # Photo gallery
│   │   ├── Facilities.js      # Amenities grid
│   │   ├── Testimonials.js    # Customer reviews
│   │   ├── FAQ.js             # Accordion FAQ section
│   │   ├── Contact.js         # Contact form and info
│   │   ├── Footer.js          # Site footer
│   │   ├── lib/
│   │   │   └── utils.js       # Utility functions (cn function)
│   │   └── ui/                # shadcn/ui components
│   │       ├── card.jsx
│   │       ├── button.jsx
│   │       ├── badge.jsx
│   │       ├── separator.jsx
│   │       ├── spotlight.jsx  # Interactive spotlight effect with framer-motion
│   │       └── spline.jsx     # 3D Spline scene component with lazy loading
│   ├── App.js                 # Main app component
│   ├── App.css                # Default React CSS
│   └── index.css              # Custom CSS with Tailwind + gym styles
├── jsconfig.json              # Path alias configuration
└── package.json               # Dependencies
```

---

## Design System

### Colors
- **Primary Background:** `#0D0D0D`
- **Secondary Background:** `#1A1A1A`
- **Light Grey:** `#808080`
- **Accent Yellow:** `#FFD60A`
- **White:** `#FFFFFF`

### Fonts
- **Display:** Oswald (headings, uppercase, letter-spacing)
- **Body:** Poppins

### CSS Classes
- `.container` - Max-width 1200px, centered
- `.section-title` - Centered 2.5rem headings with yellow span
- `.btn-yellow` - Yellow background CTA button
- `.btn-outline` - Transparent outline button
- `.card` - Standard card component
- `.class-card` - Image-based class cards
- `.hero` - Full viewport hero section
- `.hero-btns` - Hero button container
- `.hero-stats` - Stats grid (4 columns)
- `.stat-item` - Individual stat display

### Images
- Source: Unsplash URLs for gym/fitness imagery
- Format: High-quality JPEG with query parameters

---

## Navigation Structure

```
Home
About
Classes
Trainers
Membership
Testimonials
Contact
```

- Smooth scrolling enabled
- Fixed navbar with backdrop blur
- "Join Now" CTA button in navbar

---

## Component Details

### Hero.js
- Full viewport height with Card component wrapper
- Interactive Spotlight effect (follows mouse cursor)
- 3D Spline scene integration (right side)
- Headline: "Transform Your Body, Transform Your Life"
- Two CTAs: Join Now, View Classes
- Stats grid: 15+ Years, 50+ Trainers, 100+ Classes, 10K+ Members

### About.js
- Two-column grid layout
- Features list with checkmarks
- Gym interior image

### Classes.js
- 6 class types with images
- Strength Training, HIIT, Cross Training, Yoga, Boxing, Personal Training

### Other Sections
- WhyChooseUs, Membership, Trainers, Gallery, Facilities, Testimonials, FAQ, Contact, Footer

---

## Key Features

- Responsive design with mobile breakpoints (@media max-width: 968px)
- Dark theme throughout
- Card-based layouts
- Pricing tiers for membership
- FAQ accordion functionality
- Contact form with map integration
- Hover effects and transitions

---

## Development Notes

### Path Resolution
- Use `@/components/lib/utils` for utility imports
- Use `@/*` alias for src directory imports
- Relative paths: `../lib/utils` from components/ui/

### Component Patterns
- Functional components with arrow functions
- Export default for main component
- Consistent className usage
- Section IDs for navigation anchors

---

## Recent Changes

**June 21, 2026**
- Created Hero.js component with stats grid and CTAs
- Fixed import path in lamp.jsx from `../lib/utils` to `@/components/lib/utils`
- Established project context documentation
- Integrated SplineScene 3D component with Spotlight effect into Hero section
- Added spotlight.jsx, spline.jsx, and card.jsx to components/ui
- Converted TypeScript components to JavaScript for project compatibility

---

## TODO / Future Improvements

- [ ] Add mobile menu toggle for navbar
- [ ] Implement FAQ accordion state management
- [ ] Add form validation for contact form
- [ ] Consider adding animation library (Framer Motion already in dependencies)
- [ ] Add loading states for images
- [ ] Implement SEO meta tags
