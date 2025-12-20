# Leisure X Holidays - Setup Checklist

Complete this checklist to customize and launch your website.

---

## ✅ Phase 1: Initial Setup

- [ ] **Extract/Access Project Files**
  - Location: `/Users/aneesh/Desktop/Tourist Project/`
  - Files verified: ✓ All present

- [ ] **Understand Project Structure**
  - [ ] Read README.md (full documentation)
  - [ ] Read QUICK_START.md (quick setup)
  - [ ] Review PROJECT_SUMMARY.md (overview)

- [ ] **Test Local Access**
  - [ ] Open index.html in web browser
  - [ ] Verify page loads without errors
  - [ ] Check all sections visible

---

## ✅ Phase 2: Company Information

### Basic Company Details
- [ ] **Update Company Name**
  - File: index.html (lines 18, 420)
  - Change: "Leisure X Holidays" → Your Company Name

- [ ] **Update Tagline**
  - File: index.html (line 19)
  - Change: "Discover Your Next Adventure" → Your Tagline

- [ ] **Update Hero Section**
  - File: index.html (line 91-92)
  - Change heading and description

- [ ] **Update About Text**
  - File: index.html (around line 300)
  - Replace with your company description

### Contact Information
- [ ] **Update Phone Numbers**
  - File: index.html
  - Replace: "+91 98765 43210" with your numbers
  - Replace: "+91 98765 43211" with alternate number
  - Locations: Header, footer, contact section

- [ ] **Update Email Addresses**
  - File: index.html
  - Replace: "info@leisurexholidays.com" with your email
  - Replace: "support@leisurexholidays.com" with support email
  - Locations: Contact section, footer

- [ ] **Update WhatsApp Number**
  - File: index.html (line ~330)
  - Replace: "919876543210" with your WhatsApp number
  - Format: No +, no spaces, no dashes
  - Test: Click button to verify link

- [ ] **Update Physical Address**
  - File: index.html (lines 330-333)
  - Change Street Address
  - Change City, State, ZIP
  - Change Country

- [ ] **Update Copyright Year & Name**
  - File: index.html (line 420)
  - Change: "2025" if needed
  - Change: "Leisure X Holidays" to your name

---

## ✅ Phase 3: Tour Packages

For each of 6 packages (or customize as needed):

- [ ] **Package 1: Name & Details**
  - [ ] Update package name
  - [ ] Update price (₹29,999)
  - [ ] Update duration (5N / 6D)
  - [ ] Update description
  - [ ] Replace image ID (YOUR_IMAGE_ID_1)

- [ ] **Package 2: Name & Details**
  - [ ] Update package name
  - [ ] Update price
  - [ ] Update duration
  - [ ] Update description
  - [ ] Replace image ID (YOUR_IMAGE_ID_2)

- [ ] **Package 3: Name & Details**
  - [ ] Update package name
  - [ ] Update price
  - [ ] Update duration
  - [ ] Update description
  - [ ] Replace image ID (YOUR_IMAGE_ID_3)

- [ ] **Package 4: Name & Details**
  - [ ] Update package name
  - [ ] Update price
  - [ ] Update duration
  - [ ] Update description
  - [ ] Replace image ID (YOUR_IMAGE_ID_4)

- [ ] **Package 5: Name & Details**
  - [ ] Update package name
  - [ ] Update price
  - [ ] Update duration
  - [ ] Update description
  - [ ] Replace image ID (YOUR_IMAGE_ID_5)

- [ ] **Package 6: Name & Details**
  - [ ] Update package name
  - [ ] Update price
  - [ ] Update duration
  - [ ] Update description
  - [ ] Replace image ID (YOUR_IMAGE_ID_6)

- [ ] **Delete/Add Packages if needed**
  - [ ] Keep only packages you offer
  - [ ] Or duplicate and customize

---

## ✅ Phase 4: Images Setup

### Prepare Images

- [ ] **Create/Collect Images**
  - 6 package images (YOUR_IMAGE_ID_1 to 6)
  - 6 gallery images (YOUR_GALLERY_ID_1 to 6)
  - Optional: Hero background image

- [ ] **Optimize Images**
  - [ ] Resize to 800x600px minimum
  - [ ] Compress to under 2MB each
  - [ ] Use JPG or PNG format
  - Tools: TinyPNG, CompressJPEG, ImageOptim

### Upload to Google Drive

- [ ] **Create Google Drive Folder**
  - [ ] New folder: "Leisure X Holidays - Images"
  - [ ] Organize: "Packages" and "Gallery" subfolders

- [ ] **Upload 6 Package Images**
  - [ ] Dubai/Beach image
  - [ ] Mountain/Adventure image
  - [ ] Water/Island image
  - [ ] Cultural/Temple image
  - [ ] International/Landmark image
  - [ ] Nature/Scenic image

- [ ] **Upload 6 Gallery Images**
  - [ ] Scenic destination photo
  - [ ] Beach/Water scene
  - [ ] Mountain/Nature scene
  - [ ] Cultural site
  - [ ] Sunset/Landscape
  - [ ] Tourist activity

### Get Image IDs

- [ ] **For Each Image:**
  - [ ] Right-click image
  - [ ] Select "Get link"
  - [ ] Copy link (format: https://drive.google.com/open?id=XXXXX)
  - [ ] Extract ID (XXXXX part)
  - [ ] Make sure sharing is set to "Anyone with link"

- [ ] **Update index.html**
  - [ ] Replace YOUR_IMAGE_ID_1 with actual ID
  - [ ] Replace YOUR_IMAGE_ID_2 with actual ID
  - [ ] Replace YOUR_IMAGE_ID_3 with actual ID
  - [ ] Replace YOUR_IMAGE_ID_4 with actual ID
  - [ ] Replace YOUR_IMAGE_ID_5 with actual ID
  - [ ] Replace YOUR_IMAGE_ID_6 with actual ID
  - [ ] Replace YOUR_GALLERY_ID_1 through 6

- [ ] **Test Image Loading**
  - [ ] Refresh page
  - [ ] Verify all images appear
  - [ ] Check on mobile view
  - [ ] Try in incognito window

---

## ✅ Phase 5: Branding & Design

- [ ] **Review Color Scheme**
  - [ ] Primary color: #1e5a96 (blue)
  - [ ] Secondary color: #ff6b35 (orange)
  - [ ] Accent color: #ffd700 (gold)
  - [ ] Do these match your brand?

- [ ] **Customize Colors (If Needed)**
  - [ ] File: styles/styles.css (lines 9-16)
  - [ ] Change --primary-color to your brand color
  - [ ] Change --secondary-color to your accent
  - [ ] Test: Refresh browser and check appearance

- [ ] **Review Typography**
  - [ ] Current font: Segoe UI (clean, professional)
  - [ ] Keep as-is or change in styles.css line 22

- [ ] **Check Button Text**
  - [ ] "Enquire Now" buttons
  - [ ] "Chat on WhatsApp" button
  - [ ] "Send Message" button
  - [ ] Update if desired

---

## ✅ Phase 6: Content Review

- [ ] **Why Choose Us Section**
  - [ ] Review 4 feature cards
  - [ ] Update if needed:
    - [ ] Worldwide Destinations
    - [ ] Best Rates
    - [ ] Expert Team
    - [ ] Customizable

- [ ] **About/Features List**
  - [ ] Review feature bullets
  - [ ] Update:
    - [ ] Exclusive destination packages
    - [ ] Competitive pricing
    - [ ] 24/7 customer support
    - [ ] Personalized itineraries

- [ ] **Newsletter Section**
  - [ ] Review heading and description
  - [ ] Update if needed

- [ ] **Footer Links**
  - [ ] Check Quick Links
  - [ ] Check Services
  - [ ] Update social media URLs (Facebook, Instagram, etc.)

---

## ✅ Phase 7: Functionality Testing

### Mobile Menu
- [ ] **Test on Desktop**
  - [ ] Menu appears in horizontal list
  - [ ] Hover effects work
  - [ ] Links navigate to sections

- [ ] **Test on Tablet (768px)**
  - [ ] Hamburger menu appears
  - [ ] Click hamburger → menu opens
  - [ ] Click link → menu closes and scrolls
  - [ ] Click outside → menu closes

- [ ] **Test on Mobile (480px)**
  - [ ] Hamburger visible and centered
  - [ ] Touch-friendly (large tap areas)
  - [ ] Navigation smooth

### Navigation
- [ ] **Test Smooth Scrolling**
  - [ ] Click "Home" → scrolls to top
  - [ ] Click "Packages" → scrolls to packages
  - [ ] Click "Gallery" → scrolls to gallery
  - [ ] Click "About Us" → scrolls to about
  - [ ] Click "Contact" → scrolls to contact

### Contact Form
- [ ] **Test Form Validation**
  - [ ] Submit empty → shows error
  - [ ] Enter invalid email → shows error
  - [ ] Enter invalid phone → shows error
  - [ ] Fill all fields → opens email client

- [ ] **Verify Form Fields**
  - [ ] Name field works
  - [ ] Email field works
  - [ ] Phone field works
  - [ ] Message field works

### Contact Methods
- [ ] **Test WhatsApp Button**
  - [ ] Click → opens WhatsApp
  - [ ] Desktop → opens web.whatsapp.com
  - [ ] Mobile → opens WhatsApp app

- [ ] **Test Phone Numbers**
  - [ ] Click phone link
  - [ ] Desktop → should be clickable
  - [ ] Mobile → should dial number

- [ ] **Test Email Links**
  - [ ] Click email link
  - [ ] Desktop → opens email client
  - [ ] Mobile → opens email app

### Gallery
- [ ] **Test Gallery Images**
  - [ ] All 6 images load
  - [ ] Hover effect works (zoom)
  - [ ] Responsive on mobile

### Packages
- [ ] **Test Package Cards**
  - [ ] All 6 packages display
  - [ ] Images load correctly
  - [ ] Prices visible
  - [ ] "Enquire Now" buttons work
  - [ ] Responsive grid

### Newsletter
- [ ] **Test Newsletter Form**
  - [ ] Can enter email
  - [ ] Submit validation works
  - [ ] Success message appears

---

## ✅ Phase 8: Responsive Design

- [ ] **Desktop View (1200px+)**
  - [ ] All sections visible
  - [ ] Grid displays multiple columns
  - [ ] Navigation horizontal
  - [ ] Spacing correct

- [ ] **Tablet View (768px - 1199px)**
  - [ ] Hamburger menu appears
  - [ ] Content still readable
  - [ ] Images scale correctly
  - [ ] Touch targets adequate

- [ ] **Mobile View (480px - 767px)**
  - [ ] Hamburger menu functional
  - [ ] Single column layout
  - [ ] All content accessible
  - [ ] Typography readable

- [ ] **Small Mobile (<480px)**
  - [ ] Layout doesn't break
  - [ ] Text readable without zoom
  - [ ] Buttons large enough
  - [ ] Images scale properly

- [ ] **Landscape Orientation**
  - [ ] Works on mobile landscape
  - [ ] Content visible
  - [ ] Not too much scrolling

---

## ✅ Phase 9: Performance & Quality

- [ ] **Check Loading Speed**
  - [ ] Page loads in < 3 seconds
  - [ ] No console errors (F12 → Console)
  - [ ] All resources load (images, CSS, JS)

- [ ] **Browser Compatibility**
  - [ ] Chrome: Works ✓
  - [ ] Firefox: Works ✓
  - [ ] Safari: Works ✓
  - [ ] Edge: Works ✓

- [ ] **Accessibility**
  - [ ] Keyboard navigation works
  - [ ] Tab through elements: functional
  - [ ] High contrast readable
  - [ ] Form labels present

- [ ] **SEO Check**
  - [ ] Title tag updated
  - [ ] Meta description present
  - [ ] Headings hierarchy correct
  - [ ] Images have alt text

---

## ✅ Phase 10: Final Review

- [ ] **Spelling & Grammar**
  - [ ] Company name spelled correctly
  - [ ] No typos in contact info
  - [ ] No typos in package names
  - [ ] Descriptions well-written

- [ ] **Information Accuracy**
  - [ ] Phone numbers correct
  - [ ] Email addresses correct
  - [ ] WhatsApp number correct
  - [ ] Address accurate
  - [ ] Pricing accurate
  - [ ] Duration accurate

- [ ] **Design Consistency**
  - [ ] Colors consistent throughout
  - [ ] Spacing even
  - [ ] Typography consistent
  - [ ] Button styles consistent

- [ ] **All Links Work**
  - [ ] Internal links navigate correctly
  - [ ] External links open in new tab
  - [ ] No broken links

---

## ✅ Phase 11: Deployment Preparation

- [ ] **Choose Hosting Platform**
  - [ ] Netlify (Recommended)
  - [ ] GitHub Pages
  - [ ] Vercel
  - [ ] Traditional web host
  - [ ] AWS S3

- [ ] **Prepare Deployment**
  - [ ] All files saved
  - [ ] No unsaved changes
  - [ ] Backup created
  - [ ] Documentation reviewed

- [ ] **Optional: Set Up Domain**
  - [ ] Purchase domain (GoDaddy, Namecheap, etc.)
  - [ ] Configure DNS records
  - [ ] Plan SSL certificate (usually free)

---

## ✅ Phase 12: Go Live!

- [ ] **Deploy to Hosting**
  - [ ] Upload files to chosen platform
  - [ ] Verify upload successful
  - [ ] Get live URL

- [ ] **Post-Launch Testing**
  - [ ] Visit live URL
  - [ ] Test all features on live site
  - [ ] Verify contact form works
  - [ ] Check images load correctly
  - [ ] Test on real mobile device
  - [ ] Check loading speed

- [ ] **Share Website**
  - [ ] Send URL to team/stakeholders
  - [ ] Update social media bios
  - [ ] Add to Google Business Profile
  - [ ] Notify customers

- [ ] **Optional: Add Analytics**
  - [ ] Create Google Analytics account
  - [ ] Add tracking code to index.html
  - [ ] Verify tracking working
  - [ ] Set up goals/conversions

---

## ✅ Phase 13: Ongoing Maintenance

- [ ] **Regular Updates**
  - [ ] Weekly: Check site loads correctly
  - [ ] Monthly: Review contact inquiries
  - [ ] Quarterly: Update packages/prices
  - [ ] Annually: Review and improve

- [ ] **Monitor Performance**
  - [ ] Check Google Analytics monthly
  - [ ] Monitor page load speed
  - [ ] Fix any broken links
  - [ ] Update outdated content

- [ ] **Keep Backups**
  - [ ] Backup files regularly
  - [ ] Backup before major changes
  - [ ] Test backup restoration

---

## 📋 File Locations Reference

| Task | File | Location |
|------|------|----------|
| Company Info | index.html | Lines 18, 91-92, 300, 420 |
| Phone Numbers | index.html | Search: +91 |
| Emails | index.html | Search: @ |
| WhatsApp | index.html | Line 330 |
| Packages | index.html | Section: packages |
| Gallery | index.html | Section: gallery |
| Colors | styles/styles.css | Lines 9-16 |
| Responsive | styles/responsive.css | All responsive rules |
| JavaScript | js/app.js | All functionality |

---

## 🎯 Summary

**Total Steps:** 96+
**Estimated Time:** 2-4 hours
**Difficulty:** Easy - Just edit text and add images!

---

## ✨ After Completion

Your website will have:
- ✅ Professional design
- ✅ Full responsiveness
- ✅ All contact methods
- ✅ Package showcase
- ✅ Image gallery
- ✅ Your branding
- ✅ Live on the internet

---

## 📞 Need Help?

- **Quick Questions:** See QUICK_START.md
- **Detailed Guide:** See README.md
- **Customization:** See CUSTOMIZATION.md
- **Deployment:** See DEPLOYMENT.md

---

**Congratulations! You're ready to launch your Leisure X Holidays website! 🚀**

Mark this checklist complete and share your live website! ✈️
