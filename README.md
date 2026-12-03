This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

## Contact form email

The contact form sends messages through Gmail SMTP with Nodemailer. Add these values to `.env.local` (do not commit this file):

```env
SMTP_EMAIL=your-gmail-address@gmail.com
SMTP_APP_PASSWORD=your-16-character-gmail-app-password
```

Create a Gmail App Password in your Google Account after enabling 2-Step Verification. Use the App Password, not your regular account password. Set the same environment variables in your hosting provider before deploying. The custom CAPTCHA is verified by the app and does not use Google reCAPTCHA or an API key.

## RankOnPilot blog

The blog listing and article pages fetch published content from RankOnPilot on the server. No local blog database is used. Add these values to `.env.local` and to your hosting provider:

```env
RANKONPILOT_API_URL=https://www.rankonpilot.com
RANKONPILOT_BLOG_ENDPOINT=/api/public/blogs
RANKONPILOT_API_KEY=your-rankonpilot-api-key
RANKONPILOT_WEBSITE_URL=https://your-live-leafio-domain.com
RANKONPILOT_WEBHOOK_SECRET=your-webhook-signing-secret
RANKONPILOT_WEBHOOK_BEARER_TOKEN=your-webhook-bearer-token
RANKONPILOT_WEBHOOK_URL=https://your-live-leafio-domain.com/api/rankonpilot
```

Set the public production origin so canonical, Open Graph, and Twitter image
URLs resolve to the live Leafio site:

```bash
NEXT_PUBLIC_SITE_URL=https://your-live-leafio-domain.com
```

In RankOnPilot, configure the webhook destination to the same `/api/rankonpilot` URL. Use the live Leafio domain, not a URL belonging to another website. Keep all keys and tokens on the server; never expose them in client-side code or commit `.env.local`.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
