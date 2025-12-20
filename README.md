# Leisure X Holidays - Tourist Agency Website

A modern, responsive static website for Leisure X Holidays tourism agency. Built with HTML5, CSS3, and vanilla JavaScript with full mobile and desktop support.

## Features

✨ **Responsive Design**
- Fully responsive layout that works on mobile, tablet, and desktop
- Mobile-first approach with touch-optimized interface
- Adaptive navigation with hamburger menu for mobile devices

🎨 **Professional UI**
- Modern color scheme with primary, secondary, and accent colors
- Smooth animations and transitions
- Beautiful card-based layout for packages and galleries
- Professional typography and spacing

📦 **Tour Packages Section**
- Showcase popular tour packages with images and pricing
- Easy package browsing with "Enquire Now" buttons
- Dynamic pricing display

🖼️ **Gallery**
- Beautiful image gallery showcasing destinations
- Hover effects and smooth transitions
- Optimized image loading

💬 **Contact & Communication**
- Contact form with validation
- WhatsApp integration for quick messaging
- Email contact options
- Phone number display with call links
- Physical address information

📱 **Mobile Optimizations**
- Touch-friendly button sizes
- Optimized font sizes for mobile reading
- Hamburger menu for navigation
- Fast loading and smooth performance
- Support for dark mode (system preference)

♿ **Accessibility**
- WCAG compliant structure
- Keyboard navigation support
- Semantic HTML
- ARIA labels where applicable
- Reduced motion support

## Project Structure

```
Tourist Project/
├── index.html              # Main HTML file
├── styles/
│   ├── styles.css         # Main stylesheet
│   └── responsive.css     # Responsive design rules
├── js/
│   └── app.js            # JavaScript functionality
├── package.json           # Project metadata
└── README.md             # This file
```

## Getting Started

### Prerequisites
- Any modern web browser
- Node.js (optional, for local server)
- Basic knowledge of HTML, CSS, JavaScript

### Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd /Users/aneesh/Desktop/Tourist\ Project
   ```

2. **Install dependencies (optional, for development server):**
   ```bash
   npm install
   ```

3. **Open in browser:**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     npm run serve
     ```
   - Access at: `http://localhost:8080`

## Configuration

### Update Company Information

Edit the following in `index.html`:

1. **Phone Numbers** (Search for "98765 43210"):
   ```html
   <a href="tel:+919876543210">+91 98765 43210</a>
   ```

2. **Email Addresses** (Search for "info@leisurexholidays.com"):
   ```html
   <a href="mailto:info@leisurexholidays.com">info@leisurexholidays.com</a>
   ```

3. **Physical Address**:
   ```html
   <p>123 Tourism Street<br>Travel City, TC 400007<br>India</p>
   ```

4. **WhatsApp Link** (Search for "wa.me"):
   ```html
   <a href="https://wa.me/919876543210?text=Hello%20Leisure%20X%20Holidays!">
     Chat on WhatsApp
   </a>
   ```

### Add Images from Google Drive

To use images from Google Drive:

1. **Upload images to Google Drive**
2. **Get the file ID:**
   - Right-click image → Get link
   - Copy the ID from the URL
   - Format: `https://drive.google.com/uc?export=view&id=YOUR_FILE_ID`

3. **Replace placeholders in `index.html`:**
   ```html
   <!-- For package images -->
   <img src="https://drive.google.com/uc?export=view&id=YOUR_IMAGE_ID_1" alt="Dubai Tour">
   
   <!-- For gallery images -->
   <img src="https://drive.google.com/uc?export=view&id=YOUR_GALLERY_ID_1" alt="Destination">
   ```

4. **Example Image IDs (replace with your own):**
   ```
   Package Images: YOUR_IMAGE_ID_1 to YOUR_IMAGE_ID_6
   Gallery Images: YOUR_GALLERY_ID_1 to YOUR_GALLERY_ID_6
   ```

### Customize Colors

Edit the CSS variables in `styles/styles.css`:

```css
:root {
  --primary-color: #1e5a96;      /* Main blue */
  --secondary-color: #ff6b35;    /* Orange accent */
  --accent-color: #ffd700;       /* Gold accent */
  --dark-color: #1a1a1a;         /* Dark background */
  --light-color: #f5f5f5;        /* Light background */
  --text-color: #333;            /* Main text */
  --border-color: #ddd;          /* Borders */
  --whatsapp-color: #25d366;     /* WhatsApp green */
}
```

## Features in Detail

### Navigation
- Sticky navigation bar with smooth scroll to sections
- Mobile-friendly hamburger menu
- Active link highlighting
- Responsive design for all screen sizes

### Hero Section
- Eye-catching banner with call-to-action button
- Animated background elements
- Responsive typography

### Why Choose Us
- Feature cards with icons
- Hover animations
- Grid layout that adapts to screen size

### Tour Packages
- Beautiful card layout
- Price display
- Duration information
- Quick enquiry buttons
- Responsive grid (3 columns on desktop, 1 on mobile)

### Gallery
- Image showcase
- Hover zoom effects
- Responsive grid layout
- Smooth transitions

### Contact Section
- Contact form with validation
- Contact information box
- WhatsApp integration button
- Email and phone links
- Physical address

### Newsletter
- Email subscription form
- Call-to-action section

### Footer
- Quick navigation links
- Services listing
- Social media links
- Copyright information

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript (Vanilla)** - No dependencies required
- **Font Awesome** - Icon library
- **Google Drive** - Image hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Android)
- IE 11+ (with polyfills)

## Performance Optimizations

- Minimal HTTP requests
- CSS media queries for responsive design
- Smooth animations using CSS transforms
- Lazy loading support for images
- Optimized font loading
- Minified CSS and JavaScript ready for production

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- High contrast colors
- Readable font sizes
- Proper heading hierarchy
- Alt text for images

## Mobile Breakpoints

- **1200px and above**: Desktop layout
- **768px - 1199px**: Tablet layout
- **480px - 767px**: Mobile landscape
- **Below 480px**: Mobile portrait
- **Below 320px**: Very small devices

## Dark Mode Support

The site includes CSS dark mode support using `prefers-color-scheme: dark`. Colors automatically adapt based on system preferences.

## How to Deploy

### Option 1: Static Hosting (Recommended)
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Push to gh-pages branch
- **AWS S3**: Upload files to S3 bucket
- **Firebase Hosting**: Use Firebase CLI

### Option 2: Traditional Web Host
- FTP upload files to your hosting server
- Ensure index.html is in the root directory

## Contact Form Setup

The contact form can be configured to send emails in multiple ways:

1. **Default**: Opens user's default email client
2. **Backend Integration**: Connect to your backend API
3. **Third-party Services**: Use Formspree, Basin, or similar

## WhatsApp Integration

The WhatsApp button uses the WhatsApp Web API:
- Updates the phone number in the link to your company's number
- Customize the message text in the `text=` parameter
- Users need to be a WhatsApp contact or have WhatsApp installed

## Future Enhancements

- Backend integration for form submissions
- Dynamic package loading from database
- User authentication system
- Booking system integration
- Payment gateway integration
- Multi-language support
- Blog section
- Customer reviews/testimonials
- Live chat support

## File Size

- index.html: ~15 KB
- styles.css: ~20 KB
- responsive.css: ~15 KB
- app.js: ~12 KB
- **Total**: ~62 KB (before image assets)

## SEO Optimization

Already included:
- Semantic HTML
- Meta tags
- Heading hierarchy
- Alt text for images
- Structured data ready for implementation

To further improve SEO:
- Add Google Analytics
- Add XML sitemap
- Add robots.txt
- Implement structured data (JSON-LD)
- Add OG meta tags for social sharing

## Troubleshooting

### Images not loading from Google Drive
- Verify the file ID is correct
- Ensure the image is shared publicly
- Check browser console for CORS errors

### Navigation menu not working on mobile
- Check if JavaScript is enabled
- Verify hamburger.classList exists
- Clear browser cache

### Styling looks broken
- Ensure both CSS files are loaded
- Check for CSS file path issues
- Clear browser cache and do hard refresh (Ctrl+Shift+R)

## License

This project is available for use by Leisure X Holidays. All rights reserved.

## Support

For issues or questions:
- Email: support@leisurexholidays.com
- Phone: +91 98765 43210

## Changelog

### Version 1.0.0 (Current)
- Initial release
- Responsive design
- Mobile-first approach
- WhatsApp integration
- Contact form
- Gallery section
- Tour packages display

---

Made with ❤️ for Leisure X Holidays
