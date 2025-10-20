# 🚀 Quick Start Guide - XtarzLab Website

Get your website running in 5 minutes!

## Step 1: Install Dependencies (2 minutes)

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages including React, Vite, Tailwind CSS, and more.

## Step 2: Add Your Images (1 minute)

You mentioned you have your company logo and founder image. Add them now:

1. **Company Logo**: Place at `public/logo.png`
2. **Founder Image**: Place at `public/founder.jpg`

> **Don't have them ready?** No problem! The site works with placeholders and you can add them later.

## Step 3: Start Development Server (30 seconds)

```bash
npm run dev
```

Your website will open automatically at `http://localhost:3000` 🎉

## Step 4: Customize Content (1 minute)

Open these files and update with your information:

### Contact Information
- `src/components/Contact.jsx` - Update email, phone, address (lines 70-95)
- `src/components/Footer.jsx` - Update footer contact info (lines 140-160)

### Social Media Links
- `src/components/Footer.jsx` - Update social links (lines 20-65)

## Step 5: Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates optimized production files in the `dist` folder.

## What's Included?

✅ Modern, responsive design  
✅ Hero section with auto-sliding carousel  
✅ 8 service cards (all your services included)  
✅ About section with founder profile  
✅ Tech stack showcase (20+ technologies)  
✅ Blog section (ready for your content)  
✅ Working contact form (shows success message)  
✅ Professional footer with newsletter  
✅ Smooth scrolling navigation  
✅ Mobile-friendly design  
✅ Production-ready build system  

## Next Steps

### Option A: Quick Deploy (Recommended)
1. Push to GitHub
2. Connect to Vercel (free)
3. Deploy with one click
   
See `DEPLOYMENT.md` for detailed instructions.

### Option B: Customize First
1. Update all placeholder content
2. Add your real images
3. Customize colors in `tailwind.config.js`
4. Add real blog posts
5. Test on mobile
6. Then deploy!

## Project Structure

```
xtarzlab-website/
├── src/
│   ├── components/     # All React components
│   │   ├── Header.jsx      # Navigation
│   │   ├── Hero.jsx        # Hero slider
│   │   ├── Services.jsx    # Your 8 services
│   │   ├── About.jsx       # Vision, mission, founder
│   │   ├── TechStack.jsx   # Technologies
│   │   ├── Blogs.jsx       # Blog posts
│   │   ├── Contact.jsx     # Contact form
│   │   └── Footer.jsx      # Footer
│   ├── App.jsx         # Main app
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── package.json        # Dependencies
└── vite.config.js      # Build config
```

## Need Help?

📖 **Detailed Setup**: See `SETUP.md`  
🚀 **Deployment Guide**: See `DEPLOYMENT.md`  
📚 **Full Documentation**: See `README.md`  

## Common Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview production build
```

## Troubleshooting

**Build fails?**
- Ensure you're using Node.js 16 or higher
- Delete `node_modules` and run `npm install` again

**Port 3000 in use?**
- The dev server will automatically try port 3001, 3002, etc.

**Images not showing?**
- Make sure they're in the `public` folder
- Reference them as `/logo.png` not `./logo.png`

---

## 🎯 Your Website Features

### 1. Hero Section
- 3 rotating slides with smooth transitions
- Call-to-action buttons
- Scroll indicator animation

### 2. Services Section
All 8 of your services beautifully displayed:
- Web Development
- WordPress Development
- Mobile App Development
- AI / Machine Learning Solutions
- Data Analytics & Business Intelligence
- Business Automation
- AI Agents & Chatbots
- Research & Development

### 3. About Section
- Your vision statement
- Your mission statement
- Founder profile with image placeholder
- Company stats

### 4. Tech Stack
20+ technology logos including:
- React, Vue, Angular
- Node.js, Python
- TensorFlow, PyTorch
- MongoDB, PostgreSQL
- AWS, Docker, Kubernetes
- And more!

### 5. Contact Form
- Name, email, phone, subject, message fields
- Form validation
- Success message (backend integration ready)

### 6. Footer
- Quick links navigation
- Services list
- Contact information
- Social media links
- Newsletter signup
- Back-to-top button

---

**Ready to launch?** 🚀

Start with `npm install` and then `npm run dev`

**Questions?** Check the other documentation files or contact hello@xtarzlab.com

---

Built with ❤️ using React + Vite + Tailwind CSS

