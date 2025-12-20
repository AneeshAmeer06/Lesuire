# Leisure X Holidays - Customization Guide

Complete guide to customize your Leisure X Holidays website with your own information.

---

## 📝 Table of Contents
1. [Basic Information](#basic-information)
2. [Contact Details](#contact-details)
3. [Tour Packages](#tour-packages)
4. [Images from Google Drive](#images-from-google-drive)
5. [Colors & Branding](#colors--branding)
6. [Content Updates](#content-updates)
7. [Advanced Customization](#advanced-customization)

---

## Basic Information

### Company Name & Tagline

**File:** `index.html`

**Step 1:** Find line ~18
```html
<div class="logo">
  <h1>Leisure X Holidays</h1>
  <p class="tagline">Discover Your Next Adventure</p>
</div>
```

**Step 2:** Replace with your details:
```html
<div class="logo">
  <h1>Your Company Name</h1>
  <p class="tagline">Your Tagline Here</p>
</div>
```

### Hero Section Title

**File:** `index.html` | **Line:** ~90

**Find:**
```html
<h2>Your Gateway to Unforgettable Adventures</h2>
<p>Explore the world's most beautiful destinations with Leisure X Holidays</p>
```

**Replace:**
```html
<h2>Your Hero Title</h2>
<p>Your hero description</p>
```

### About Section Text

**File:** `index.html` | **Line:** ~300

**Find:**
```html
<p>Welcome to Leisure X Holidays, your trusted partner...</p>
<p>Our mission is to make international and domestic travel...</p>
```

**Replace with your about text**

---

## Contact Details

### Phone Numbers

**File:** `index.html` | **Multiple Locations**

**Find all instances of:**
```html
+91 98765 43210
+91 98765 43211
```

**Replace with your numbers:**
```html
+91 XXXXXXXXXX
+91 XXXXXXXXXX
```

### Email Addresses

**File:** `index.html` | **Multiple Locations**

**Find:**
```html
info@leisurexholidays.com
support@leisurexholidays.com
```

**Replace with:**
```html
your.email@yourcompany.com
support@yourcompany.com
```

### WhatsApp Number

**File:** `index.html` | **Line:** ~325

**Find:**
```html
<a href="https://wa.me/919876543210?text=Hello%20Leisure%20X%20Holidays!..."
```

**Replace WhatsApp number (without +, no spaces):**
```html
<a href="https://wa.me/919876543210?text=Hello%20Leisure%20X%20Holidays!..."
                        ↑↑ Replace this
```

**Format: CountryCode (without +) + Phone Number**
- Example: India code is 91, so +919876543210 becomes 919876543210
- Example: USA code is 1, so +12025551234 becomes 12025551234

### Physical Address

**File:** `index.html` | **Line:** ~330

**Find:**
```html
<p>123 Tourism Street<br>Travel City, TC 400007<br>India</p>
```

**Replace:**
```html
<p>Your Street Address<br>Your City, State ZipCode<br>Country</p>
```

---

## Tour Packages

### Edit Package Information

**File:** `index.html` | **Section ID:** `packages` (~Line 160)

Each package has this structure:
```html
<div class="package-card">
  <div class="package-image">
    <img src="https://drive.google.com/uc?export=view&id=YOUR_IMAGE_ID_1" alt="Dubai Tour">
    <span class="price">₹29,999</span>
  </div>
  <div class="package-details">
    <h3>Dubai Experience</h3>
    <p class="duration"><i class="fas fa-calendar"></i> 5N / 6D</p>
    <p class="description">Explore the luxury and adventure of Dubai...</p>
    <a href="#contact" class="btn btn-secondary">Enquire Now</a>
  </div>
</div>
```

### Customize:
1. **Package Name:** Change `<h3>Dubai Experience</h3>`
2. **Price:** Change `₹29,999`
3. **Duration:** Change `5N / 6D` (Nights / Days)
4. **Description:** Change the description text
5. **Image:** Replace `YOUR_IMAGE_ID_1` with your image ID

### Example Customization:
```html
<div class="package-card">
  <div class="package-image">
    <img src="https://drive.google.com/uc?export=view&id=YOUR_BALI_ID" alt="Bali Holiday">
    <span class="price">₹25,999</span>
  </div>
  <div class="package-details">
    <h3>Bali Holiday</h3>
    <p class="duration"><i class="fas fa-calendar"></i> 4N / 5D</p>
    <p class="description">Beautiful beaches and temples of Bali await you.</p>
    <a href="#contact" class="btn btn-secondary">Enquire Now</a>
  </div>
</div>
```

### Add More Packages:
Copy any package card and paste it after the last one, then customize.

---

## Images from Google Drive

### Step 1: Get Image ID from Google Drive

1. **Upload image to Google Drive**
2. **Right-click on image**
3. **Select "Get link"**
4. **Copy the link** (example: `https://drive.google.com/open?id=1_ABC123xyz`)
5. **Extract ID** (example: `1_ABC123xyz`)

### Step 2: Verify Image Sharing

1. In link dialog, ensure sharing is **"Anyone with the link"**
2. **Copy** the link
3. **Share** it

### Step 3: Find Image IDs in Index.html

**Search for these placeholders:**
- Package images: `YOUR_IMAGE_ID_1` through `YOUR_IMAGE_ID_6`
- Gallery images: `YOUR_GALLERY_ID_1` through `YOUR_GALLERY_ID_6`

### Step 4: Replace Placeholders

**Find (example):**
```html
<img src="https://drive.google.com/uc?export=view&id=YOUR_IMAGE_ID_1" alt="Dubai Tour">
```

**Replace with your ID:**
```html
<img src="https://drive.google.com/uc?export=view&id=1_ABC123xyz" alt="Dubai Tour">
```

### Image Requirements

- **Format:** JPG, PNG, WebP
- **Size:** Optimize before uploading (under 2MB per image)
- **Dimensions:** 
  - Package images: 800x600px minimum
  - Gallery images: 800x600px minimum
- **Quality:** High resolution for professional look

### Image Optimization Tools

- **TinyPNG:** https://tinypng.com/
- **Compress JPEG:** https://compressjpeg.com/
- **ImageOptim:** https://imageoptim.com/

---

## Colors & Branding

### Change Primary Color

**File:** `styles/styles.css` | **Line:** ~9

**Find:**
```css
:root {
  --primary-color: #1e5a96;
```

**Replace with your color:**
```css
:root {
  --primary-color: #your-color-code;
```

**Popular colors:**
- Blue: `#1e5a96` (default)
- Green: `#27ae60`
- Purple: `#8e44ad`
- Teal: `#16a085`
- Navy: `#2c3e50`

### Change Secondary Color

**Find:**
```css
--secondary-color: #ff6b35;
```

**Replace:**
```css
--secondary-color: #your-accent-color;
```

**Popular accent colors:**
- Orange: `#ff6b35` (default)
- Red: `#e74c3c`
- Pink: `#e91e63`
- Yellow: `#f39c12`
- Lime: `#2ecc71`

### Change Accent Color

**Find:**
```css
--accent-color: #ffd700;
```

**Replace:**
```css
--accent-color: #your-accent-color;
```

### Preview Colors

- **Color Picker:** https://htmlcolorcodes.com/
- **Color Palette Generator:** https://coolors.co/
- **Brand Color Tool:** https://brandcolors.net/

---

## Content Updates

### Update Feature Cards (Why Choose Us)

**File:** `index.html` | **Line:** ~115

**Find:**
```html
<div class="feature-card">
  <i class="fas fa-globe"></i>
  <h3>Worldwide Destinations</h3>
  <p>Explore exotic locations across the globe</p>
</div>
```

**Customize:**
- Change heading text
- Change description text
- Change icon (see Font Awesome icons below)

### Change Font Awesome Icons

**Icons location:** https://fontawesome.com/icons/

Popular travel icons:
- Airplane: `<i class="fas fa-plane"></i>`
- Globe: `<i class="fas fa-globe"></i>`
- Money: `<i class="fas fa-dollar-sign"></i>`
- People: `<i class="fas fa-users"></i>`
- Check: `<i class="fas fa-check-circle"></i>`
- Hotel: `<i class="fas fa-hotel"></i>`
- Camera: `<i class="fas fa-camera"></i>`
- Map: `<i class="fas fa-map-marker-alt"></i>`

### Update About Section

**File:** `index.html` | **Line:** ~300

**Find:**
```html
<div class="about-text">
  <p>Welcome to Leisure X Holidays...</p>
  <p>Our mission is to make...</p>
  <ul class="about-features">
    <li><i class="fas fa-check"></i> Exclusive destination packages</li>
    <!-- ... more features ... -->
  </ul>
</div>
```

**Customize:**
1. Replace paragraphs with your text
2. Add/remove feature list items
3. Change feature descriptions

---

## Advanced Customization

### Change Logo/Brand Name in Footer

**File:** `index.html` | **Line:** ~420

**Find:**
```html
<p>&copy; 2025 Leisure X Holidays. All rights reserved.</p>
```

**Replace:**
```html
<p>&copy; 2025 Your Company Name. All rights reserved.</p>
```

### Add Your Social Media Links

**File:** `index.html` | **Line:** ~400

**Find:**
```html
<a href="https://facebook.com" target="_blank"><i class="fab fa-facebook"></i></a>
<a href="https://instagram.com" target="_blank"><i class="fab fa-instagram"></i></a>
```

**Replace URLs:**
```html
<a href="https://facebook.com/yourpage" target="_blank"><i class="fab fa-facebook"></i></a>
<a href="https://instagram.com/yourprofile" target="_blank"><i class="fab fa-instagram"></i></a>
```

### Modify Newsletter Description

**File:** `index.html` | **Line:** ~365

**Find:**
```html
<h2>Subscribe to Our Newsletter</h2>
<p>Get exclusive travel deals and destination tips delivered to your inbox</p>
```

**Replace:**
```html
<h2>Your Newsletter Title</h2>
<p>Your newsletter description</p>
```

### Change Button Text

**Find all:**
```html
<a href="#contact" class="btn btn-secondary">Enquire Now</a>
```

**Replace text:**
```html
<a href="#contact" class="btn btn-secondary">Get Quote</a>
```

### Update Form Fields

**File:** `index.html` | **Line:** ~310

The contact form has these fields:
- Name
- Email
- Phone
- Message

To add more fields:
```html
<div class="form-group">
  <input type="text" id="destination" name="destination" placeholder="Preferred Destination" required>
</div>
```

---

## Common Customization Tasks

### Add a New Section

1. **Create new `<section>` with unique ID**
2. **Add styling in `styles/styles.css`**
3. **Add link in navigation menu**
4. **Add responsive styles if needed**

Example:
```html
<section id="testimonials" class="testimonials">
  <div class="container">
    <h2>What Our Customers Say</h2>
    <!-- Add content here -->
  </div>
</section>
```

### Add New Navigation Link

**File:** `index.html` | **Line:** ~20

**Find:**
```html
<ul class="nav-menu">
  <li><a href="#home" class="nav-link">Home</a></li>
  <li><a href="#packages" class="nav-link">Packages</a></li>
  <!-- ... -->
</ul>
```

**Add new link:**
```html
<li><a href="#testimonials" class="nav-link">Testimonials</a></li>
```

### Change Background Colors of Sections

**File:** `styles/styles.css`

Find section (example):
```css
.packages {
  padding: 80px 20px;
  background-color: white;
}
```

Change `background-color`:
```css
.packages {
  padding: 80px 20px;
  background-color: #f5f5f5;  /* Change this */
}
```

### Modify Fonts

**File:** `styles/styles.css` | **Line:** ~22

**Current:**
```css
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

**Change to:**
```css
body {
  font-family: 'Arial', sans-serif;
  /* or */
  font-family: 'Georgia', serif;
  /* or */
  font-family: 'Courier New', monospace;
}
```

---

## Testing Your Changes

### After each change:

1. **Save the file** (Ctrl+S or Cmd+S)
2. **Refresh browser** (F5 or Cmd+R)
3. **Hard refresh** if needed (Ctrl+Shift+R or Cmd+Shift+R)
4. **Test on mobile** (Resize or use DevTools)
5. **Check for errors** (F12 → Console tab)

### Mobile Testing

1. **Resize browser window** (narrow it down)
2. **Or use DevTools:** Press F12 → Click device icon
3. **Or on real phone:** Use local IP address

---

## Backup Your Changes

**Create backup before major changes:**

```bash
# On Mac
cp -r "/Users/aneesh/Desktop/Tourist Project" "/Users/aneesh/Desktop/Tourist Project Backup"

# Or manually: Right-click folder → Duplicate
```

---

## Common Issues & Solutions

### Issue: Content appears broken after editing

**Solution:**
1. Check for unclosed tags (missing `</div>` etc.)
2. Hard refresh browser (Ctrl+Shift+R)
3. Check browser console (F12)

### Issue: Images not appearing

**Solution:**
1. Verify image ID is correct
2. Check Google Drive sharing is public
3. Use incognito window to test

### Issue: Styling looks wrong

**Solution:**
1. Save CSS file
2. Hard refresh (Ctrl+Shift+R)
3. Clear browser cache

### Issue: Mobile layout broken

**Solution:**
1. Check responsive.css is loaded
2. Test in different browser
3. Clear cache and refresh

---

## Where to Find Everything

| What | Where |
|------|-------|
| Company Name | index.html line 18, 420 |
| Phone Numbers | index.html (search: +91) |
| Emails | index.html (search: @) |
| WhatsApp Number | index.html line 330 |
| Address | index.html line 330-333 |
| Packages | index.html section id="packages" |
| Gallery Images | index.html section id="gallery" |
| About Text | index.html section id="about" |
| Colors | styles/styles.css line 9-16 |
| Fonts | styles/styles.css line 22 |
| Mobile Styles | styles/responsive.css |
| JavaScript | js/app.js |

---

## Getting Help

- **Full Docs:** README.md
- **Quick Start:** QUICK_START.md
- **Deployment:** DEPLOYMENT.md
- **Configuration:** config.json
- **Project Summary:** PROJECT_SUMMARY.md

---

**Happy customizing! Your website will be live soon! 🚀**
