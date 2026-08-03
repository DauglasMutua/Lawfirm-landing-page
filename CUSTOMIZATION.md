# Customization Guide - Step by Step

This guide walks you through customizing the law firm website for your own practice.

## 🎯 Top Priority Customizations

Do these first to make it your own:

### 1. Change Company Name (5 minutes)

**Find & Replace "Smith & Partners":**

1. Open `index.html`
2. Press `Ctrl+H` (or `Cmd+H` on Mac) - Opens Find & Replace
3. Find: `Smith & Partners`
4. Replace with: `Your Law Firm Name`
5. Click "Replace All"

**Locations to update:**
- Line 6: `<title>` tag (appears in browser tab)
- Line 34: Navbar brand
- Line 281: Footer section
- Line 429: Copyright notice

### 2. Update Contact Information (5 minutes)

**Phone Number:**
- Find: `(555) 123-4567`
- Replace with: `(YOUR) YOUR-NUMBER`
- Appears in: Navbar contact section, footer

**Email:**
- Find: `info@smithpartners.com`
- Replace with: `your@email.com`
- Appears in: Contact section, footer

**Address:**
```html
<!-- Find this section in Contact area (around line 350) -->
<p>123 Law Street<br>
Suite 500<br>
Downtown City, ST 12345</p>

<!-- Replace with your actual address -->
<p>Your Street Address<br>
Your Suite/Floor<br>
Your City, ST ZIP</p>
```

**Office Hours:**
```html
<!-- Find around line 365 -->
<p>Monday - Friday: 9:00 AM - 6:00 PM<br>
Saturday: 10:00 AM - 2:00 PM<br>
Sunday: Closed</p>

<!-- Update to your hours -->
```

### 3. Replace Logo (5 minutes)

**Option A: Use Your Own Logo**
1. Save your logo as `logo.svg` or convert to SVG
2. Replace the file at: `assets/logo.svg`
3. If logo needs size adjustment, edit `css/styles.css`:
   ```css
   .logo {
     height: 40px;  /* Change this value */
   }
   ```

**Option B: Use Text Only**
Replace logo image with text in `index.html`:
```html
<!-- Current (around line 34) -->
<img src="assets/logo.svg" alt="Smith & Partners" class="logo">

<!-- Replace with -->
<span class="firm-name">Your Firm</span>
```

Then add CSS in `css/styles.css`:
```css
.firm-name {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--primary-dark);
}
```

### 4. Update Team Members (10 minutes)

Find the team section in `index.html` (around line 270):

```html
<!-- Example of one team member -->
<div class="team-member">
  <div class="member-image">👨‍⚖️</div>  <!-- Emoji or image -->
  <h4>John Smith</h4>              <!-- Attorney name -->
  <p class="member-title">Founding Partner, Corporate Law</p>  <!-- Title -->
  <p class="member-bio">20+ years in corporate law and business formation.</p>  <!-- Bio -->
</div>
```

**To add your team:**
1. Replace emojis with real photos:
   ```html
   <img src="images/john.jpg" alt="John Smith" class="member-image">
   ```
   Then add to `css/styles.css`:
   ```css
   .member-image {
     width: 150px;
     height: 150px;
     border-radius: 50%;
     object-fit: cover;
   }
   ```

2. Update all text fields (name, title, bio)
3. Add/remove members by copying the entire `team-member` div

### 5. Customize Services (15 minutes)

Find Services section in `index.html` (around line 100):

```html
<!-- Example service card -->
<div class="service-card">
  <div class="service-icon">
    <svg><!-- Icon SVG --></svg>
  </div>
  <h3>Corporate Law</h3>
  <p>Business formation, contract drafting, compliance...</p>
  <a href="#" class="service-link">Learn more →</a>
</div>
```

**To customize:**

1. **Change service name**: Replace `<h3>` text
2. **Change description**: Update `<p>` text
3. **Change icon**: Replace SVG code with your own (see Icon Resources below)
4. **Add/remove services**: Copy/delete entire `service-card` divs

**Icon Resources:**
- Heroicons: heroicons.com (free SVGs)
- Feather Icons: feathericons.com
- Or use Font Awesome (requires CDN link)

## 🎨 Styling Customizations

### Change Color Scheme

**Open:** `css/styles.css`

**Find (line ~8):**
```css
:root {
  --primary-dark: #1a3a52;
  --primary-blue: #2c5aa0;
  --accent-gold: #c9a961;
  /* ... other colors ... */
}
```

**Example: Change to Green Theme**
```css
:root {
  --primary-dark: #1b4332;        /* Dark green */
  --primary-blue: #2d6a4f;        /* Medium green */
  --accent-gold: #a8dadc;         /* Light green accent */
  --text-dark: #1b4332;
  /* Keep others the same */
}
```

**Common Color Codes:**
- Deep Blue: #003366
- Professional Gray: #444444
- Accent Red: #d32f2f
- Accent Green: #388e3c
- Accent Orange: #f57c00

Use colorhexa.com to find perfect colors.

### Change Fonts

**Open:** `index.html` head section (lines 9-10)

**Current:**
```html
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

**To change fonts:**
1. Visit fonts.google.com
2. Search for fonts you want (e.g., "Georgia", "Open Sans")
3. Select weights (usually 400, 600, 700)
4. Copy the `<link>` code and replace above
5. Update CSS font names:
   ```css
   :root {
     --font-serif: 'New Font Name', serif;
     --font-sans: 'New Font Name', sans-serif;
   }
   ```

### Adjust Spacing

**Open:** `css/styles.css` (lines 20-30)

```css
:root {
  --spacing-xs: 0.5rem;   /* Small gaps */
  --spacing-sm: 1rem;     /* Regular spacing */
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;     /* Large sections */
  --spacing-2xl: 4rem;
  --spacing-3xl: 6rem;    /* Extra large */
}
```

**To make site more spacious:**
```css
/* Increase all values by 50% */
--spacing-lg: 3rem;      /* was 2rem */
--spacing-xl: 4.5rem;    /* was 3rem */
--spacing-3xl: 9rem;     /* was 6rem */
```

## 📝 Content Customizations

### Update Home Page Text

**Hero Section (lines 50-70):**
```html
<h1>Trusted Legal Counsel for Individuals and Businesses</h1>
<!-- Change to your tagline -->

<p>Expert attorneys providing practical solutions...</p>
<!-- Change to your description -->
```

### Edit Practice Areas

Find around line 155:
```html
<div class="practice-item">
  <h4>Business & Corporate</h4>  <!-- Category name -->
  <ul>
    <li>Business Formation</li>   <!-- Practice items -->
    <li>Contracts & Agreements</li>
    <!-- Add/remove items -->
  </ul>
</div>
```

### Update Testimonials

Find around line 310:
```html
<div class="testimonial-card">
  <div class="stars">⭐⭐⭐⭐⭐</div>  <!-- 1-5 stars -->
  <p class="quote">"Your client testimonial here..."</p>
  <p class="author">— Client Name, Type</p>
</div>
```

### Edit "Why Choose Us"

Find around line 210:
```html
<div class="why-card">
  <div class="why-icon">⚖️</div>              <!-- Emoji icon -->
  <h3>Experienced Team</h3>                 <!-- Benefit title -->
  <p>Description of your strength...</p>    <!-- Benefit description -->
</div>
```

## 🔧 Form Customization

### Update Contact Form Dropdown

Find contact form (around line 365):
```html
<select name="service" required>
  <option value="">Select Service Area</option>
  <option value="corporate">Corporate Law</option>
  <option value="litigation">Litigation</option>
  <option value="family">Family Law</option>
  <!-- Add/remove options to match your services -->
</select>
```

### Change Form Fields

```html
<!-- Current field -->
<input type="text" name="name" placeholder="Full Name" required>

<!-- You can add, remove, or modify fields:
     - name (text)
     - email (email)
     - phone (tel)
     - service (select dropdown)
     - message (textarea)
     - Add custom fields as needed
-->

<input type="text" name="company" placeholder="Company Name">
```

## 📱 Mobile Customization

### Adjust Mobile Menu Breakpoint

**In `css/styles.css` (line ~620):**

```css
@media (max-width: 768px) {
  /* Styles for tablets and below */
}
```

To show desktop menu on tablets:
```css
@media (max-width: 600px) {
  /* Only hide menu on phones, not tablets */
}
```

### Change Mobile Logo Size

```css
@media (max-width: 768px) {
  .logo {
    height: 30px;  /* Smaller on mobile */
  }
}
```

## 🚀 Deployment Customizations

### Update SEO Meta Tags

In `index.html` head section (line 5):

```html
<!-- Current -->
<title>Smith & Partners — Trusted Legal Counsel</title>

<!-- Change to -->
<title>Your Firm Name — Your Main Service</title>

<!-- Add description meta tag after title -->
<meta name="description" content="Your firm description for search engines. Keep under 160 characters.">
```

### Add Google Analytics (Optional)

Add before closing `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_ID');
</script>
```

Replace `YOUR_ID` with your Google Analytics ID.

## ⚖️ Legal/Compliance

### Add Legal Disclaimer

Update footer text (around line 430):
```html
<p>&copy; 2024 Your Firm Name. All rights reserved. | 
Disclaimer: This website is for informational purposes only 
and should not be construed as legal advice.</p>
```

### Add Privacy Policy Link

Update footer links (around line 425):
```html
<li><a href="privacy.html">Privacy Policy</a></li>
<li><a href="terms.html">Terms of Service</a></li>
```

## ✅ Customization Checklist

- [ ] Change company name (all 10 locations)
- [ ] Update phone number
- [ ] Update email address
- [ ] Update office address and hours
- [ ] Replace/update logo
- [ ] Update team members (names, titles, photos)
- [ ] Update services (if needed)
- [ ] Update practice areas
- [ ] Update testimonials
- [ ] Update "Why Choose Us" section
- [ ] Customize colors to brand
- [ ] Update fonts (optional)
- [ ] Update SEO meta tags
- [ ] Set up contact form (Formspree/Netlify)
- [ ] Add Google Analytics
- [ ] Test on mobile devices
- [ ] Verify all links work
- [ ] Check forms submit correctly

## 🎓 Next Steps

1. **Make all customizations above** (25-45 minutes)
2. **Test on mobile** (DevTools: Press F12, click phone icon)
3. **Test contact form** (submit a test message)
4. **Test links** (click all navigation links)
5. **Validate HTML** (validator.w3.org)
6. **Deploy to hosting** (Netlify/Vercel is easiest)

## 💡 Pro Tips

- **Use images**: Replace emojis with professional photos
- **Add more content**: You can add more team members, testimonials, services
- **Update regularly**: Keep hours, phone, team info current
- **Monitor forms**: Set up email notifications for contact submissions
- **Google Business**: Create a Google Business Profile for local SEO

---

**Questions?** See README.md or STRUCTURE.md for more help.

**Happy customizing!** 🎉
