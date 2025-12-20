# Quick Start Guide - Leisure X Holidays Website

## 🚀 Get Started in 5 Minutes

### Step 1: Open the Website
```bash
# Simply open index.html in your web browser
open /Users/aneesh/Desktop/"Tourist Project"/index.html

# OR start a local server
cd /Users/aneesh/Desktop/"Tourist Project"
npm install
npm run serve
# Then visit: http://localhost:8080
```

### Step 2: Update Company Information

1. **Open `index.html`** in a text editor
2. **Find and replace:**

| Find | Replace With |
|------|--------------|
| `+91 98765 43210` | Your phone number |
| `info@leisurexholidays.com` | Your email |
| `Leisure X Holidays` | Your company name |
| `123 Tourism Street` | Your address |

### Step 3: Add Your Images from Google Drive

1. **Upload images to Google Drive**
2. **Get image ID:**
   - Right-click → Get link
   - Copy the ID from URL
   - Example: `https://drive.google.com/open?id=1_ABC123xyz...`
   - Use: `1_ABC123xyz...`

3. **Replace in index.html:**
   ```html
   <!-- Package images -->
   <img src="https://drive.google.com/uc?export=view&id=YOUR_IMAGE_ID_1" alt="Dubai Tour">
   
   <!-- Gallery images -->
   <img src="https://drive.google.com/uc?export=view&id=YOUR_GALLERY_ID_1" alt="Destination">
   ```

### Step 4: Test the Features

- ✅ **Navigation:** Click menu items, should scroll smoothly
- ✅ **Mobile Menu:** Resize to mobile, hamburger should appear
- ✅ **Packages:** Click "Enquire Now" button
- ✅ **WhatsApp:** Click "Chat on WhatsApp" button
- ✅ **Contact Form:** Fill and submit (opens email)
- ✅ **Responsive:** Test on mobile, tablet, desktop

### Step 5: Deploy

Choose one of these (easiest first):

1. **Netlify (Recommended)**
   - Go to https://app.netlify.com/drop
   - Drag your folder
   - Done!

2. **GitHub Pages (Free)**
   - Push to GitHub
   - Enable Pages in settings
   - Done!

3. **Any Web Host**
   - FTP upload files
   - Set index.html as home page
   - Done!

---

## 📁 File Structure

```
Tourist Project/
├── index.html          ← Main file, edit company info here
├── styles/
│   ├── styles.css     ← Main design
│   └── responsive.css ← Mobile design
├── js/
│   └── app.js         ← Functionality
├── config.json        ← Company settings
├── package.json       ← Dependencies
├── README.md          ← Full documentation
└── DEPLOYMENT.md      ← Deployment guide
```

---

## 🎨 Customization Shortcuts

### Change Colors
Edit `:root` in `styles/styles.css`:
```css
:root {
  --primary-color: #1e5a96;      /* Main color */
  --secondary-color: #ff6b35;    /* Accent color */
  /* ... other colors ... */
}
```

### Change Packages
Edit the packages in `index.html`:
```html
<div class="package-card">
  <div class="package-image">
    <img src="YOUR_IMAGE_URL" alt="Tour Name">
    <span class="price">₹29,999</span>
  </div>
  <div class="package-details">
    <h3>Tour Name</h3>
    <p class="duration">5N / 6D</p>
    <p class="description">Description here...</p>
  </div>
</div>
```

### Change WhatsApp Number
Find in `index.html`:
```html
<a href="https://wa.me/919876543210?text=Hello%20Leisure%20X%20Holidays!">
```
Replace `919876543210` with your number (country code + number, no spaces).

---

## 📱 Test on Mobile

### Option 1: Use Your Phone
1. If using local server: Find your computer IP
2. Visit: `http://YOUR_IP:8080` on phone

### Option 2: Chrome DevTools
1. Open index.html in Chrome
2. Press F12
3. Click device icon (top-left)
4. Select different devices

### Option 3: Responsive Design Mode
1. Open index.html in any browser
2. Press Ctrl+Shift+M (Windows) or Cmd+Shift+M (Mac)

---

## ✨ Features Checklist

- ✅ Fully responsive (mobile & desktop)
- ✅ WhatsApp integration
- ✅ Email contact
- ✅ Phone contact
- ✅ Contact form
- ✅ Tour packages showcase
- ✅ Image gallery
- ✅ Newsletter signup
- ✅ Smooth animations
- ✅ Professional design
- ✅ Fast loading
- ✅ SEO ready

---

## 🐛 Common Issues & Solutions

### Images not showing?
```
1. Check Google Drive image is shared publicly
2. Verify image ID is correct
3. Reload page (Ctrl+Shift+R)
```

### Mobile menu not working?
```
1. Ensure JavaScript is enabled
2. Check browser console (F12)
3. Try different browser
```

### Website looks broken?
```
1. Reload with Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
2. Clear browser cache
3. Try private/incognito window
```

### Contact form not working?
```
1. Fill all fields
2. Use valid email
3. It should open your email client
4. To auto-send, use Formspree (see docs)
```

---

## 📞 Contact Your Users

Users can reach you via:

| Method | Feature |
|--------|---------|
| **WhatsApp** | Click button → opens chat |
| **Phone** | Click number → calls (mobile) |
| **Email** | Click email → opens client |
| **Contact Form** | Fill form → opens email |

---

## 🎯 Next Steps

1. ✅ Customize company info
2. ✅ Add your images
3. ✅ Test all features
4. ✅ Deploy to live server
5. ✅ Share with customers!

---

## 📚 Full Documentation

For detailed information, see:
- **README.md** - Complete documentation
- **DEPLOYMENT.md** - Deployment guide
- **config.json** - Company configuration

---

## 💡 Tips

- **Mobile First:** Always test on phone
- **Images:** Use high quality, compressed images
- **Updates:** Keep contact info current
- **Analytics:** Add Google Analytics after launch
- **Backup:** Keep copies of your files

---

## 🎉 You're All Set!

Your Leisure X Holidays website is ready to use!

**Questions?** See README.md or DEPLOYMENT.md

Happy traveling! ✈️
