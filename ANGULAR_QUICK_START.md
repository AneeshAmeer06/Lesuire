# Angular Quick Start Guide

Get the Leisure X Holidays Angular application running in 5 minutes.

## ⚡ 5-Minute Setup

### 1. Open Terminal
```bash
cd "/Users/aneesh/Desktop/Tourist Project"
```

### 2. Install Dependencies
```bash
npm install
```
*This downloads all required packages (~200MB)*

### 3. Start Development Server
```bash
npm start
```
*Wait for "✔ Compiled successfully" message*

### 4. Open in Browser
```
http://localhost:4200/
```

### 5. Start Developing! 🎉

---

## 🔨 Common Commands

### Development
```bash
npm start              # Start dev server (port 4200)
npm test              # Run unit tests
```

### Building
```bash
npm run build         # Build for development
npm run build:prod    # Build for production
```

### Preview Build
```bash
npx serve dist/leisure-x-holidays
# Open http://localhost:3000
```

---

## 📂 Project Structure Quick Reference

```
src/
├── app/
│   ├── components/        # UI Components (navbar, hero, packages, etc.)
│   ├── services/          # TourService, ContactService
│   ├── app.module.ts      # Root module
│   ├── app-routing.module.ts
│   └── app.component.*    # Root component
├── environments/          # Dev/Prod config
├── styles.css            # Global styles
└── main.ts               # Entry point

angular.json             # CLI config
package.json             # Dependencies
tsconfig.json            # TypeScript config
```

---

## 🎯 What's Already Set Up

✅ **9 Components**
- Navbar with mobile menu
- Hero section
- Features showcase
- Tour packages
- Image gallery
- About section
- Contact form
- Newsletter signup
- Footer

✅ **2 Services**
- TourService (data management)
- ContactService (contact info & forms)

✅ **Routing**
- 5 main routes
- Responsive design
- Mobile-friendly

✅ **Forms**
- Contact form with validation
- Newsletter signup form
- Reactive Forms pattern

✅ **Styling**
- Responsive CSS
- Mobile breakpoints
- Gradient effects
- Animations

---

## 🚀 Next Steps

### Option 1: Explore the App
1. Open http://localhost:4200/
2. Navigate through all pages
3. Test responsive design (F12 → toggle device toolbar)
4. Fill out forms to test validation

### Option 2: Make Your First Change
1. Open `src/app/components/hero/hero.component.html`
2. Change `<h1>` text
3. Save file
4. See changes instantly in browser

### Option 3: Add a New Tour Package
1. Open `src/app/services/tour.service.ts`
2. Add to `packages` array:
```typescript
{
  id: 7,
  name: 'Your Destination',
  duration: '5 Days',
  price: '$1,499',
  description: 'Description here',
  imageId: 'GOOGLE_DRIVE_IMAGE_ID'
}
```
3. Save file
4. Check packages page

---

## 📱 Testing Responsive Design

### In Browser DevTools
1. Press **F12** to open DevTools
2. Click **Device Toolbar** icon (or Ctrl+Shift+M)
3. Test different screen sizes:
   - Mobile (375px)
   - Tablet (768px)
   - Desktop (1024px+)

### Test Devices
- Rotate phone to landscape
- Test form inputs on mobile
- Check navigation menu

---

## 🔧 Configuration Quick Reference

### Update Company Info
**File**: `src/app/services/contact.service.ts`
```typescript
phones: ['+91 YOUR_NUMBER'],
emails: ['your@email.com'],
address: 'Your Address',
whatsappNumber: '91YOUR_NUMBER'
```

### Add Tour Package
**File**: `src/app/services/tour.service.ts`
```typescript
packages: Package[] = [
  {
    id: 7,
    name: 'New Tour',
    duration: '7 Days',
    price: '$2,000',
    description: 'Amazing tour...',
    imageId: 'YOUR_GOOGLE_DRIVE_ID'
  }
];
```

### Change Colors
**File**: `src/styles.css`
```css
:root {
  --primary-color: #667eea;    /* Change purple */
  --secondary-color: #764ba2;  /* Change dark purple */
  --accent-color: #ff6b6b;     /* Change red */
}
```

---

## 🐛 Troubleshooting

### "Port 4200 already in use"
```bash
ng serve --port 4201
# Then open http://localhost:4201
```

### "Cannot find module" error
```bash
rm -rf node_modules package-lock.json
npm install
npm start
```

### Changes not showing
1. Check browser console (F12)
2. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. Check file is saved
4. Check terminal for errors

### Dependencies not installing
```bash
npm cache clean --force
npm install
```

---

## 📚 Documentation

- **ANGULAR_README.md** - Full guide and features
- **DEVELOPMENT_GUIDE.md** - How to extend the app
- **MIGRATION_GUIDE.md** - How we migrated from HTML
- **COMPONENTS_SUMMARY.md** - Component inventory

---

## 🎨 Default Styling

The application comes with:

| Feature | Default |
|---------|---------|
| Primary Color | Purple (#667eea) |
| Secondary Color | Dark Purple (#764ba2) |
| Accent Color | Red (#ff6b6b) |
| Font | Poppins (Google Fonts) |
| Mobile Breakpoint | 768px |
| Tablet Breakpoint | 480px |

---

## 📦 Pre-installed Dependencies

```json
{
  "@angular/core": "^17.0.0",
  "@angular/forms": "^17.0.0",
  "@angular/router": "^17.0.0",
  "rxjs": "^7.8.0",
  "typescript": "~5.2.0"
}
```

All development tools included (CLI, testing, etc.)

---

## ✨ Features Ready to Use

### Contact Form
- Input validation
- Error messages
- Success feedback
- Integrates with contact info

### WhatsApp Integration
- Direct messaging link
- Pre-formatted text
- Accessible from contact page

### Image Gallery
- Google Drive hosted images
- Responsive grid
- Mobile optimized

### Newsletter
- Email subscription
- Form validation
- Success message

---

## 🚀 Deploy When Ready

### Build for Production
```bash
npm run build:prod
```

### Output Location
```
dist/leisure-x-holidays/
```

### Deploy Options
- **Firebase**: `firebase deploy`
- **Netlify**: `netlify deploy --prod`
- **Vercel**: `vercel --prod`
- **Traditional Server**: Copy `dist/` folder contents

---

## 🎯 Key Takeaways

✅ **Development**: `npm start`  
✅ **Production Build**: `npm run build:prod`  
✅ **Testing**: `npm test`  
✅ **Responsive**: Works on all devices  
✅ **Scalable**: Ready for features  
✅ **Documented**: Full guides available  

---

## 📞 Need Help?

1. **Check Errors**: Open DevTools (F12) → Console tab
2. **Check Terminal**: Look for error messages when saving
3. **Read Docs**: See documentation files listed above
4. **Angular Docs**: https://angular.io/docs

---

## 🎓 Learning Path

1. **Start**: Run `npm start`, explore app
2. **Explore**: Look at component files in `src/app/components/`
3. **Modify**: Change text in HTML files, see live updates
4. **Extend**: Add new components using Angular CLI
5. **Deploy**: Build with `npm run build:prod`

---

## 🔥 Pro Tips

- Use VS Code with Angular extension
- Open DevTools to inspect components
- Use async pipe in templates
- Keep services for shared data
- Use RxJS for reactive updates
- Test on multiple devices

---

**Ready to go! 🚀 Run `npm start` to begin.**

---

**Questions?** Check the full documentation files or visit https://angular.io/docs
