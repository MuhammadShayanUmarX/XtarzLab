# XtarzLab Website - Setup Guide

## Quick Start

Follow these steps to get your website up and running:

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Images

You mentioned having a company logo and founder image. Add them to the project:

#### Company Logo
- Place your logo at: `public/logo.png` (or `.svg` for better quality)
- Recommended size: 200x200px or larger
- Update reference in `src/components/Header.jsx` if needed

#### Founder Image
- Place founder photo at: `public/founder.jpg`
- Recommended size: 800x800px or larger
- Update the About section in `src/components/About.jsx`:

```jsx
// Replace the placeholder div in About.jsx (around line 51-60) with:
<div className="h-[400px] lg:h-[500px] overflow-hidden">
  <img 
    src="/founder.jpg" 
    alt="Muhammad Shayan Umar - Founder & CEO" 
    className="w-full h-full object-cover"
  />
</div>
```

#### Update Logo in Header
In `src/components/Header.jsx`, replace the text logo with:

```jsx
<Link to="hero" smooth={true} duration={500} className="cursor-pointer">
  <img src="/logo.png" alt="XtarzLab" className="h-10 md:h-12" />
</Link>
```

### 3. Customize Contact Information

Update your actual contact details in:
- `src/components/Contact.jsx` (lines 70-95)
- `src/components/Footer.jsx` (lines 140-160)

Replace placeholder addresses, phone numbers, and emails with your real information.

### 4. Configure Social Media Links

Update social media URLs in:
- `src/components/Contact.jsx` (lines 105-135)
- `src/components/Footer.jsx` (lines 20-65)

### 5. Set Up Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Then edit `.env` with your actual values.

### 6. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your website.

### 7. Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Customization Guide

### Change Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: {
    // Customize these colors
    500: '#0ea5e9',
    600: '#0284c7',
    // ... etc
  }
}
```

### Add More Services

Edit `src/components/Services.jsx` and add to the `services` array.

### Add Real Blog Posts

Edit `src/components/Blogs.jsx` and update the `blogs` array with your actual content.

### Configure Contact Form Backend

By default, the contact form shows a success message without sending data. To connect a backend:

1. Create an API endpoint for form submissions
2. Update `src/components/Contact.jsx` handleSubmit function:

```jsx
const handleSubmit = async (e) => {
  e.preventDefault()
  setIsSubmitting(true)
  
  try {
    const response = await fetch('YOUR_API_ENDPOINT', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
    
    if (response.ok) {
      setSubmitMessage('Thank you! We will contact you soon.')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    }
  } catch (error) {
    setSubmitMessage('Error sending message. Please try again.')
  } finally {
    setIsSubmitting(false)
  }
}
```

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
npm run build
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deployments.

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm i -g netlify-cli
```

2. Deploy:
```bash
npm run build
netlify deploy --prod
```

Or drag and drop the `dist` folder to netlify.com.

### Deploy to Traditional Hosting

1. Build the project:
```bash
npm run build
```

2. Upload the contents of the `dist` folder to your web server via FTP/SFTP.

3. Ensure your server is configured to serve the `index.html` for all routes.

## Adding Analytics

### Google Analytics

1. Get your GA4 tracking ID
2. Add to `.env`:
```
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

3. Add to `index.html` in the `<head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

## Performance Tips

1. **Optimize Images**: Use WebP format and appropriate sizes
2. **Enable CDN**: Use a CDN for faster global delivery
3. **Enable Compression**: Ensure gzip/brotli is enabled on your server
4. **Cache Strategy**: Set appropriate cache headers
5. **Lazy Loading**: Already implemented for images

## SEO Optimization

1. Update meta tags in `index.html`
2. Add sitemap.xml
3. Add robots.txt
4. Submit to Google Search Console
5. Add structured data (Schema.org)

## Support

For questions or issues:
- Email: hello@xtarzlab.com
- Documentation: See README.md

---

Built with React + Vite + Tailwind CSS

