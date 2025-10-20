# XtarzLab Website - Deployment Guide

## Production Checklist

Before deploying to production, ensure you've completed these steps:

### 1. Content & Assets
- [ ] Add company logo to `public/logo.png`
- [ ] Add founder image to `public/founder.jpg`
- [ ] Update contact information in Contact and Footer components
- [ ] Update social media links
- [ ] Review and customize all text content
- [ ] Add real blog posts (if applicable)

### 2. Configuration
- [ ] Update meta tags in `index.html`
- [ ] Configure `.env` file with production values
- [ ] Update `sitemap.xml` with your actual domain
- [ ] Update `robots.txt` with your domain
- [ ] Configure analytics (Google Analytics, etc.)

### 3. Testing
- [ ] Test on multiple browsers (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile devices (iOS and Android)
- [ ] Test all navigation links
- [ ] Test contact form
- [ ] Check responsive design on different screen sizes
- [ ] Verify all images load correctly
- [ ] Test smooth scrolling
- [ ] Check console for errors

### 4. Performance
- [ ] Optimize images (use WebP, compress)
- [ ] Run Lighthouse audit (aim for 90+ scores)
- [ ] Test page load speed
- [ ] Enable compression on server
- [ ] Set up CDN (optional but recommended)

### 5. SEO
- [ ] Submit sitemap to Google Search Console
- [ ] Add Open Graph meta tags
- [ ] Add Twitter Card meta tags
- [ ] Set up Google Analytics
- [ ] Create 404 page (optional)

## Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Free tier available
- Automatic HTTPS
- Global CDN
- Zero configuration
- Automatic deployments from Git

**Steps:**

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Vercel auto-detects Vite and configures everything
6. Click "Deploy"

**Custom Domain:**
1. In Vercel dashboard, go to Settings > Domains
2. Add your domain
3. Update DNS records as instructed

### Option 2: Netlify

**Why Netlify?**
- Free tier available
- Easy drag-and-drop deployment
- Form handling built-in
- Automatic HTTPS

**Steps:**

**Method A: Drag & Drop**
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com)
3. Drag the `dist` folder to the deployment area

**Method B: Git Integration**
1. Push code to GitHub
2. Connect repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy

**Custom Domain:**
1. Go to Domain Settings
2. Add custom domain
3. Follow DNS configuration instructions

### Option 3: GitHub Pages

**Steps:**

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/xtarzlab-website",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Update `vite.config.js`:
```js
export default defineConfig({
  base: '/xtarzlab-website/',
  // ... rest of config
})
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: Traditional Hosting (cPanel, etc.)

**Steps:**

1. Build the project:
```bash
npm run build
```

2. Connect to your server via FTP/SFTP

3. Upload contents of `dist` folder to `public_html` or web root

4. Configure `.htaccess` for SPA routing:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Option 5: AWS S3 + CloudFront

**Steps:**

1. Build the project:
```bash
npm run build
```

2. Create S3 bucket with static website hosting

3. Upload `dist` contents to S3

4. Create CloudFront distribution

5. Point your domain to CloudFront

6. Configure SSL certificate

## Environment Variables for Production

Create `.env.production`:

```bash
VITE_SITE_NAME=XtarzLab
VITE_SITE_URL=https://yourdomain.com
VITE_CONTACT_API_URL=https://api.yourdomain.com/contact
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

## Post-Deployment

### Monitor Performance

1. **Google PageSpeed Insights**
   - Visit: https://pagespeed.web.dev/
   - Test your site
   - Follow recommendations

2. **Google Search Console**
   - Add your site
   - Submit sitemap
   - Monitor indexing

3. **Analytics**
   - Verify Google Analytics is working
   - Set up conversion tracking

### Ongoing Maintenance

- Update dependencies regularly: `npm update`
- Monitor for security vulnerabilities: `npm audit`
- Keep content fresh (blog posts, etc.)
- Monitor uptime and performance
- Backup regularly

## SSL/HTTPS

Most modern hosting platforms (Vercel, Netlify) provide automatic HTTPS.

For traditional hosting:
1. Get SSL certificate (Let's Encrypt is free)
2. Install on your server
3. Update `.htaccess` to force HTTPS:

```apache
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## Troubleshooting

### Build Fails
- Check Node version (should be 16+)
- Clear node_modules: `rm -rf node_modules && npm install`
- Check for console errors

### Images Not Loading
- Verify images are in `public` folder
- Check file paths (case-sensitive)
- Verify image formats are supported

### Routing Issues (404 on refresh)
- Configure server redirects (see above)
- Verify SPA routing is set up correctly

### Slow Performance
- Optimize images (use WebP)
- Enable compression
- Use CDN
- Minimize bundle size

## Contact Form Backend

The contact form currently shows a success message without sending data. To make it functional:

### Option 1: Formspree (Easiest)

1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. Update form action in `Contact.jsx`

### Option 2: Netlify Forms

1. Add `data-netlify="true"` to form
2. Netlify automatically handles submissions

### Option 3: Custom Backend

Create your own API endpoint for form handling.

## Need Help?

- **Documentation:** See README.md and SETUP.md
- **Issues:** Check GitHub issues
- **Contact:** hello@xtarzlab.com

---

Good luck with your deployment! 🚀

