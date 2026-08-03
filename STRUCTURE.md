# Smith & Partners - File Structure & Quick Reference

## 📂 Complete Project Layout

```
smith-partners/
│
├── index.html                    # Main page - all content
│                                 # ~15KB
│                                 # Contains all sections:
│                                 #  - Navigation
│                                 #  - Hero section
│                                 #  - Services (6)
│                                 #  - Practice areas (4)
│                                 #  - Why choose us (6 reasons)
│                                 #  - About & Team (4 members)
│                                 #  - Testimonials (3)
│                                 #  - Contact form
│                                 #  - Footer
│
├── css/
│   └── styles.css               # All styling
│                                 # ~18KB
│                                 # Organization:
│                                 #  - CSS Variables (colors, spacing)
│                                 #  - Global styles
│                                 #  - Typography
│                                 #  - Buttons
│                                 #  - Navbar styles
│                                 #  - Hero section
│                                 #  - Services section
│                                 #  - Practice areas
│                                 #  - Why choose us
│                                 #  - About/Team
│                                 #  - Testimonials
│                                 #  - Contact form
│                                 #  - Footer
│                                 #  - Responsive breakpoints
│
├── js/
│   └── script.js                # All interactivity
│                                 # ~5KB
│                                 # Features:
│                                 #  - Mobile menu toggle
│                                 #  - Smooth scroll navigation
│                                 #  - Contact form handling
│                                 #  - Scroll animations
│                                 #  - Active nav highlighting
│                                 #  - Form validation
│
├── assets/
│   └── logo.svg                 # Company logo (~2KB)
│                                 # Replace with your logo
│
├── images/                       # (Create for photos)
│   ├── attorney-1.jpg
│   ├── attorney-2.jpg
│   └── ...
│
├── README.md                     # Full documentation
│
└── STRUCTURE.md                  # This file
```

## 🎯 File-by-File Breakdown

### index.html (Main Page)

**Sections & Line References:**

```html
Lines 1-20:      Head section (meta tags, fonts, CSS links)
Lines 22-47:     Navigation bar with mobile menu
Lines 49-85:     Hero section with CTA buttons and stats
Lines 87-140:    Services section (6 service cards)
Lines 142-176:   Practice areas section (4 columns)
Lines 178-209:   Why choose us section (6 benefits)
Lines 211-300:   About section with team profiles (4 members)
Lines 302-333:   Testimonials section (3 reviews)
Lines 335-398:   Contact section with form
Lines 400-450:   Footer with links
Lines 452:       JavaScript link
```

**Key IDs for Navigation:**
- `#services` - Services section
- `#practice-areas` - Practice areas section
- `#about` - About section
- `#contact` - Contact section

### css/styles.css (Styling)

**Organization by Section:**

```css
Lines 1-25:      CSS Variables (colors, fonts, spacing)
Lines 27-50:     Global styles (reset, body, links)
Lines 52-78:     Typography (headings, paragraphs)
Lines 80-115:    Buttons (.btn, .btn-primary, .btn-secondary)
Lines 117-125:   Container & utilities
Lines 127-200:   Navbar (.navbar, .mobile-menu-toggle)
Lines 202-255:   Hero section (.hero, .hero-content, .stats)
Lines 257-315:   Services (.services-grid, .service-card)
Lines 317-345:   Practice areas (.practice-grid, .practice-item)
Lines 347-375:   Why choose us (.why-us-grid, .why-card)
Lines 377-445:   About & Team (.about, .team-grid, .team-member)
Lines 447-475:   Testimonials (.testimonials-grid, .testimonial-card)
Lines 477-535:   Contact section & form (.contact-form)
Lines 537-595:   Footer (.footer, .footer-content)
Lines 597-700:   Responsive breakpoints (@media queries)
```

### js/script.js (Interactivity)

**Function Organization:**

```javascript
Lines 1-23:      Mobile menu toggle
Lines 25-48:     Contact form handling & success message
Lines 50-72:     Smooth scroll for anchor links
Lines 74-87:     Navbar scroll effect (shadow on scroll)
Lines 89-107:    Scroll animations (fade-in on viewport)
Lines 109-133:   Active navigation link highlighting
Lines 135-170:   CSS animations (@keyframes)
Lines 172-180:   Initialization & load events
Lines 182-201:   Form validation (email, phone)
Lines 203-213:   Keyboard navigation (Escape key)
Lines 215-220:   Console message
```

## 🎨 Color Palette (in css/styles.css)

```css
--primary-dark: #1a3a52;      /* Dark blue - headings, primary element */
--primary-blue: #2c5aa0;      /* Medium blue - links, buttons, accents */
--accent-gold: #c9a961;       /* Gold - highlights, numbers, hover states */
--text-dark: #2c3e50;         /* Dark gray - body text */
--text-gray: #666;            /* Medium gray - secondary text */
--text-light: #999;           /* Light gray - tertiary text */
--bg-light: #f8f9fa;          /* Very light gray - section backgrounds */
--bg-white: #ffffff;          /* White - cards, main background */
--border-color: #e0e5ea;      /* Light gray - borders */
```

## 🔤 Typography

**Fonts:**
- Headings: `Playfair Display` (serif) - elegant, professional
- Body text: `Inter` (sans-serif) - clean, readable

**Font Sizes:**
```css
h1: 3.5rem (56px)     /* Hero title */
h2: 2.5rem (40px)     /* Section headings */
h3: 1.5rem (24px)     /* Card headings */
h4: 1.25rem (20px)    /* Subheadings */
p: 1rem (16px)        /* Body text */
small: 0.9rem (14px)  /* Small text */
```

## 📏 Spacing Scale (in css/styles.css)

```css
--spacing-xs: 0.5rem   (8px)
--spacing-sm: 1rem     (16px)
--spacing-md: 1.5rem   (24px)
--spacing-lg: 2rem     (32px)
--spacing-xl: 3rem     (48px)
--spacing-2xl: 4rem    (64px)
--spacing-3xl: 6rem    (96px)
```

## 🎬 Key Classes & Their Purpose

### Layout Classes
- `.section-container` - Centered container with max-width
- `.navbar-container` - Header container
- `.hero-container` - Hero content wrapper
- `.footer-content` - Footer grid layout

### Component Classes
- `.navbar` - Fixed header
- `.mobile-menu` - Mobile navigation
- `.btn` - Base button style
- `.service-card` - Service item card
- `.practice-item` - Practice area item
- `.team-member` - Team member profile
- `.testimonial-card` - Client testimonial

### State Classes
- `.active` - Used for mobile menu and nav links
- `.mobile-menu-toggle.active` - Active hamburger menu

## 📱 Responsive Breakpoints

```css
Desktop (1024px+):     Full-width layouts, 3-4 columns
Tablet (768px-1023px):  2-3 columns, adjusted font sizes
Mobile (480px-767px):  1 column, smaller fonts, stacked layout
Small (below 480px):   Extra-small phones, minimal spacing
```

Each breakpoint in CSS uses `@media (max-width: XXXpx)` to adjust styles.

## 🔧 How to Edit Content

### Adding a Service
1. Find Services section in `index.html`
2. Copy entire `.service-card` div
3. Update:
   - `<h3>` with service name
   - `<p>` with description
   - `<svg>` with icon or use emoji instead
   - Repeat for each new service

### Adding a Team Member
1. Find Team section in `index.html`
2. Copy `.team-member` div
3. Update:
   - `.member-image` (emoji or `<img>` tag)
   - `<h4>` with name
   - `.member-title` with position
   - `.member-bio` with description

### Adding a Practice Area
1. Find Practice Areas section
2. Copy `.practice-item` div
3. Update:
   - `<h4>` with area name
   - `<li>` items in list

### Updating Contact Information
Search for these and replace:
- `(555) 123-4567` - Phone number
- `info@smithpartners.com` - Email
- `123 Law Street` - Address
- `9:00 AM - 6:00 PM` - Hours

## 🎯 Key Design Decisions

1. **Professional Palette**: Dark blue + gold conveys trust and prestige
2. **Serif + Sans**: Playfair Display (elegant) + Inter (readable)
3. **Spacing**: Generous margins create breathing room
4. **Mobile First**: Mobile menu on small screens, full nav on desktop
5. **No Dependencies**: Pure HTML/CSS/JS ensures fast loading
6. **Accessibility**: Semantic HTML, good contrast, keyboard navigation

## 📊 File Sizes & Performance

```
index.html:     15 KB
styles.css:     18 KB (unminified)
script.js:      5 KB  (unminified)
logo.svg:       2 KB
---
Total:          ~40 KB (very fast loading)
```

**Tips to reduce further:**
- Minify CSS & JS (reduces to ~10KB each)
- Use WebP images instead of JPG
- Enable gzip compression on server

## 🔗 External Dependencies

**Fonts (Google Fonts):**
- Playfair Display (https://fonts.google.com)
- Inter (https://fonts.google.com)

**No other dependencies!** Pure HTML, CSS, JavaScript.

## 🎓 Common Customizations

| What | Where | How |
|------|-------|-----|
| Change colors | css/styles.css (lines 5-20) | Edit --color variables |
| Change fonts | index.html <head> (line 9-10) | Update Google Fonts links |
| Add service | index.html (lines 100-125) | Copy service-card div |
| Edit contact form | index.html (lines 360-375) | Update input names/types |
| Add team member | index.html (lines 265-295) | Copy team-member div |
| Change logo | assets/ | Replace logo.svg file |
| Add testimonial | index.html (lines 310-330) | Copy testimonial-card div |

## 🚀 Development Workflow

1. **Make changes** in your editor
2. **Refresh browser** to see changes
3. **Test on mobile** using DevTools (F12)
4. **Validate HTML** at validator.w3.org
5. **Check responsiveness** at different screen sizes
6. **Deploy** to your hosting

## 📚 Where to Learn More

- **HTML**: developer.mozilla.org/en-US/docs/Web/HTML
- **CSS**: developer.mozilla.org/en-US/docs/Web/CSS
- **JavaScript**: javascript.info
- **Responsive Design**: web.dev/responsive-web-design-basics

---

**Questions?** Check README.md for more details or see inline comments in each file.
