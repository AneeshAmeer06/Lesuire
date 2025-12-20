# Leisure X Holidays - Angular Application

A modern, fully responsive tourism agency website built with **Angular 17**, TypeScript, and RxJS. This application showcases travel packages, gallery, and provides contact management features.

## 🎯 Project Overview

**Leisure X Holidays** is a scalable Angular application designed for a tourism agency. It features:

- ✨ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🧩 **Component-Based Architecture** - Modular, reusable Angular components
- 🔄 **Reactive Programming** - RxJS Observables for state management
- 📝 **Form Validation** - Reactive Forms with comprehensive validation
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 🔗 **Smart Routing** - Angular Router for multi-page navigation
- 📱 **WhatsApp Integration** - Direct messaging capability
- 🖼️ **Google Drive Integration** - Image hosting support

## 📋 Features

### Components
1. **Navbar** - Navigation with mobile menu toggle
2. **Hero** - Eye-catching landing section with CTA
3. **Features** - Highlights of the agency's strengths
4. **Packages** - Tour package listings with service integration
5. **Gallery** - Image gallery from Google Drive
6. **About** - Company information and values
7. **Contact** - Contact form with validation and multiple contact methods
8. **Newsletter** - Email subscription form
9. **Footer** - Site footer with links and social media

### Services
- **TourService** - Manages tour packages and gallery data using BehaviorSubjects
- **ContactService** - Handles contact information and message submission

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)
- Angular CLI (installed globally)

### Installation

```bash
# Install Angular CLI globally (if not already installed)
npm install -g @angular/cli

# Install project dependencies
npm install
```

### Development Server

```bash
# Start development server
npm start
# or
ng serve

# Open browser and navigate to
http://localhost:4200/
```

The application will automatically reload when you modify any source files.

### Build for Production

```bash
# Build for production
npm run build:prod

# Output will be in dist/leisure-x-holidays/
```

## 📁 Project Structure

```
leisure-x-holidays/
├── src/
│   ├── app/
│   │   ├── components/          # Angular components
│   │   │   ├── navbar/
│   │   │   ├── hero/
│   │   │   ├── features/
│   │   │   ├── packages/
│   │   │   ├── gallery/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── newsletter/
│   │   │   └── footer/
│   │   ├── services/            # Angular services
│   │   │   ├── tour.service.ts
│   │   │   └── contact.service.ts
│   │   ├── app.module.ts        # Root module
│   │   ├── app-routing.module.ts # Routes configuration
│   │   ├── app.component.*      # Root component
│   │   └── ...
│   ├── environments/            # Environment configs
│   ├── assets/                  # Static assets
│   ├── styles.css              # Global styles
│   ├── main.ts                 # Application entry point
│   ├── index.html              # HTML template
│   └── polyfills.ts
├── angular.json                # Angular CLI config
├── tsconfig.json               # TypeScript config
├── package.json                # Dependencies
└── README.md
```

## 🔧 Configuration

### Update Contact Information

Edit the `ContactService` in `src/app/services/contact.service.ts`:

```typescript
// Update contact details
const contactInfo: ContactInfo = {
  phones: ['+91 1234567890', '+91 9876543210'],
  emails: ['info@leisurexholidays.com', 'support@leisurexholidays.com'],
  address: 'Your Address Here',
  whatsappNumber: '911234567890' // Without + sign
};
```

### Add Tour Packages

Edit the `TourService` in `src/app/services/tour.service.ts`:

```typescript
packages: Package[] = [
  {
    id: 1,
    name: 'Dubai Delight',
    duration: '5 Days',
    price: '$1,299',
    description: 'Experience the luxury and modern architecture of Dubai.',
    imageId: 'YOUR_IMAGE_ID' // Replace with actual Google Drive image ID
  },
  // Add more packages...
];
```

### Configure Google Drive Images

1. Upload images to Google Drive
2. Get the image ID from the share URL: `https://drive.google.com/file/d/{IMAGE_ID}/view`
3. Replace image IDs in `TourService` and `GalleryComponent`

## 🌐 Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Home | Landing page with hero, features, packages, gallery |
| `/packages` | Packages | Detailed tour packages page |
| `/gallery` | Gallery | Full image gallery |
| `/about` | About | Company information |
| `/contact` | Contact | Contact form and information |

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎨 Design System

### Colors
- **Primary**: #667eea (Purple)
- **Secondary**: #764ba2 (Dark Purple)
- **Accent**: #ff6b6b (Red)
- **Dark**: #1a1a2e (Navy)
- **Light**: #f5f5f5 (Off-white)

### Typography
- **Font**: Poppins (Google Fonts)
- **Sizes**: Responsive from 14px to 2.5em

## 🔗 Integrations

### WhatsApp
Direct messaging through WhatsApp Web:
```
https://wa.me/{PHONE_NUMBER}?text={MESSAGE}
```

### Email
Direct email links:
```
mailto:{EMAIL}?subject={SUBJECT}&body={MESSAGE}
```

### Phone
Direct calling:
```
tel:{PHONE_NUMBER}
```

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run tests with code coverage
ng test --code-coverage
```

## 📦 Build & Deployment

### Angular Development Build
```bash
npm start
```

### Production Build
```bash
npm run build:prod
```

### Deploy to Firebase Hosting
```bash
npm install -g firebase-tools
firebase init
firebase deploy
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist/leisure-x-holidays
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

## 🔐 Security

- Input validation on all forms
- XSS protection through Angular's built-in sanitization
- CSRF protection ready for backend integration
- Environment-based configuration

## 📝 Form Validation Rules

### Contact Form
- **Name**: Required
- **Email**: Required, valid email format
- **Phone**: Required, numeric
- **Message**: Required, minimum 10 characters

### Newsletter Form
- **Email**: Required, valid email format

## 🚦 Performance

- Component-based lazy loading (can be implemented)
- OnPush change detection (ready to implement)
- Tree-shaking for production builds
- Minified and optimized bundle

## 🎓 Learning Resources

- [Angular Documentation](https://angular.io/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [RxJS Documentation](https://rxjs.dev/)
- [Angular CLI Guide](https://angular.io/cli)

## 📚 Dependencies

### Core
- `@angular/core` - Angular framework
- `@angular/common` - Common utilities
- `@angular/forms` - Form handling
- `@angular/router` - Routing
- `rxjs` - Reactive programming

### Development
- `@angular/cli` - Development tools
- `typescript` - Language
- `karma` - Test runner
- `jasmine` - Testing framework

## 📄 License

This project is available for commercial and personal use.

## 👨‍💻 Contributing

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For questions or issues:
- Email: support@leisurexholidays.com
- WhatsApp: [Contact via WhatsApp]
- Visit: www.leisurexholidays.com

## 🗺️ Future Enhancements

- [ ] Backend API integration
- [ ] User authentication
- [ ] Booking system
- [ ] Payment gateway (Stripe/PayPal)
- [ ] Admin panel
- [ ] Multi-language support (i18n)
- [ ] Advanced image gallery with lightbox
- [ ] Customer reviews/ratings
- [ ] Blog section
- [ ] SEO optimization

## ⭐ Version History

- **v1.0.0** (Current) - Initial release with core features

---

**Built with ❤️ using Angular 17**
