# Configuration Guide

Before deploying your portfolio, please update the following placeholder values with your actual information.

## 1. Social Media Links

**File:** `src/data/profile.ts`

Update the `contact` object with your actual profile URLs:

```typescript
contact: {
  email: "gvenkatavikas@gmail.com",
  phone: "+91-9642465118",
  github: "https://github.com/YOUR_ACTUAL_GITHUB_USERNAME",     // ← Update this
  linkedin: "https://linkedin.com/in/YOUR_ACTUAL_LINKEDIN",     // ← Update this
},
```

## 2. Project Links

**File:** `src/data/projects.ts`

For each project, add your actual GitHub repository URLs and live demo URLs:

```typescript
{
  id: 1,
  name: "PAYMENT AND MERCHANT TRANSACTION MANAGEMENT SYSTEM",
  // ...
  githubUrl: "https://github.com/YOUR_USERNAME/payment-management-system",  // ← Add actual URL
  liveUrl: "https://payment-dashboard.yourdomain.com",                      // ← Add actual URL (if deployed)
  // ...
}
```

Do this for all 4 projects:
- Payment Management System (ID: 1)
- CampusCore School Management (ID: 2)
- E-Commerce Web Application (ID: 3)
- Email Service Application (ID: 4)

## 3. Resume

**File:** `src/data/profile.ts`

Add your actual resume PDF:

```typescript
resumeUrl: "/resume.pdf",  // ← Place your resume.pdf in the public/ folder
```

Or if hosted elsewhere:
```typescript
resumeUrl: "https://yourdomain.com/resume.pdf",
```

**Action required:** Place your `resume.pdf` file in the `public/` folder.

## 4. Domain Configuration

**File:** `index.html`

Update Open Graph URLs to your actual domain:

```html
<meta property="og:url" content="https://YOUR_ACTUAL_DOMAIN.com/" />
<meta property="og:image" content="https://YOUR_ACTUAL_DOMAIN.com/og-image.png" />
<meta property="twitter:url" content="https://YOUR_ACTUAL_DOMAIN.com/" />
<meta property="twitter:image" content="https://YOUR_ACTUAL_DOMAIN.com/og-image.png" />
```

Also update the canonical URL in the `<head>` if needed.

## 5. OG Image

Create an Open Graph image (1200x630px) and place it at:
- `public/og-image.png`

This image will be shown when sharing your portfolio on social media.

## 6. Favicon

The favicon is already created at `public/favicon.svg`. If you want a custom one, replace this file.

## 7. Contact Form Backend

The contact form currently runs in **demo mode** - it shows a success message but doesn't actually send emails.

To enable real form submissions, you have several options:

### Option A: Netlify Forms (if deploying to Netlify)
Add `data-netlify="true"` to the form element in `Contact.tsx`:
```tsx
<form onSubmit={handleSubmit} className="space-y-5" noValidate data-netlify="true">
```

### Option B: Formspree
1. Create a form at https://formspree.io
2. Update the form action in `Contact.tsx`:
```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  if (!validateForm()) return;
  
  setSubmitStatus("submitting");
  try {
    const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (response.ok) {
      setSubmitStatus("success");
      setSubmitMessage("Message sent successfully!");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      throw new Error("Failed to send");
    }
  } catch {
    setSubmitStatus("error");
    setSubmitMessage("Failed to send message. Please try again.");
  }
};
```

### Option C: Custom Backend
Create an API endpoint and update the `handleSubmit` function to call your endpoint.

## 8. Analytics (Optional)

To add Google Analytics or similar, add the tracking code to `index.html` in the `<head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Quick Checklist

- [ ] Update GitHub URL in `src/data/profile.ts`
- [ ] Update LinkedIn URL in `src/data/profile.ts`
- [ ] Add GitHub URLs for all 4 projects in `src/data/projects.ts`
- [ ] Add live demo URLs for deployed projects in `src/data/projects.ts`
- [ ] Place `resume.pdf` in `public/` folder
- [ ] Update domain in `index.html` Open Graph tags
- [ ] Create and add `og-image.png` to `public/`
- [ ] Configure contact form backend (Netlify Forms / Formspree / Custom)
- [ ] Add analytics if desired
- [ ] Test locally with `npm run dev`
- [ ] Build with `npm run build`
- [ ] Deploy to Netlify or Vercel

## Need Help?

The portfolio is fully functional with placeholder data. You can:
1. Run `npm run dev` to preview locally
2. Update the configuration files above
3. Run `npm run build` to create production build
4. Deploy the `dist` folder to Netlify, Vercel, or any static hosting

All the 3D animations, interactions, and responsive design will work out of the box!