# Harshit Gupta Portfolio

**Live site:** [harshit-gupta-portfolio-hg.vercel.app](https://harshit-gupta-portfolio-hg.vercel.app) | **Resume:** available from the live site's Download Resume button | **GitHub:** [Harshitgupta077](https://github.com/Harshitgupta077)

![Portfolio homepage](public/images/project-previews/portfolio-home.png)

A portfolio of six data projects plus this personal website. The projects cover analytics, BI dashboards, machine learning, and NLP.

## Project previews

These visuals come from the deployed site and saved notebook outputs.
The Excel and Power BI repositories do not contain screenshot assets, so their dashboards are linked rather than represented with mock screenshots.

| E-commerce sales analysis | Customer churn analysis |
| --- | --- |
| ![Sales and profit by customer segment](public/images/project-previews/ecommerce-sales-profit-by-segment.png) | ![Churn count by contract type](public/images/project-previews/customer-churn-by-contract.png) |

| Email spam model comparison | Personal portfolio |
| --- | --- |
| ![Accuracy and precision comparison of spam classifiers](public/images/project-previews/spam-model-comparison.png) | ![Portfolio homepage](public/images/project-previews/portfolio-home.png) |

## Featured projects

| Project | Focus | Repository |
| --- | --- | --- |
| E-commerce Sales Analysis | Python data analysis and visualization | [ecom-sales-analysis](https://github.com/Harshitgupta077/ecom-sales-analysis) |
| Sales Dashboard (Excel) | Spreadsheet dashboard and KPI views | [sales-dashboard-using-excel](https://github.com/Harshitgupta077/sales-dashboard-using-excel) |
| Business Performance Dashboard (Power BI) | Interactive business reporting | [interactive-business-dashboard-powerbi](https://github.com/Harshitgupta077/interactive-business-dashboard-powerbi) |
| Customer Churn Prediction | Classification with scikit-learn | [customer-churn-prediction](https://github.com/Harshitgupta077/customer-churn-prediction) |
| Fraud Detection | Transaction preprocessing and SVC training | [fraud-detection-using-machine-learning](https://github.com/Harshitgupta077/fraud-detection-using-machine-learning) |
| Email Spam Detection | NLP, TF-IDF, and classifier comparison | [Email-Spam-Detection-Using-ML](https://github.com/Harshitgupta077/Email-Spam-Detection-Using-ML) |
| Personal Portfolio Website | Next.js, TypeScript, and Tailwind CSS | [harshit-gupta-portfolio](https://github.com/Harshitgupta077/harshit-gupta-portfolio) |

A premium, recruiter-focused personal portfolio built with Next.js 16 (App Router), Tailwind CSS, and Framer Motion. All content is sourced from the provided resume and public GitHub repositories (`github.com/Harshitgupta077`) — nothing has been invented.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS** — custom design tokens in `tailwind.config.ts`
- **Framer Motion** — scroll reveals, hover micro-interactions, hero signature animation
- **lucide-react** — icons
- Fonts: Poppins (display), Inter (body), JetBrains Mono (data/code accents) via `next/font/google`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

- **Projects:** `src/lib/projects.json`
- **Other portfolio content:** `src/lib/data.ts`
- **Resume PDF:** `public/resume/Harshit_Gupta_Portfolio.pdf`

When the admin panel is configured, open `/admin` on the deployed site to add, edit, or remove projects and upload a replacement resume. Saving creates a commit in the configured GitHub repository; Vercel then rebuilds the public site.

## Admin panel setup

The admin panel uses GitHub sign-in and only allows the username set in `GITHUB_ADMIN_USER`. GitHub write access is kept on the server in a fine-grained token limited to this repository.

1. Create a GitHub OAuth App. Set its callback URL to `https://YOUR-SITE.vercel.app/api/auth/callback/github`.
2. Create a fine-grained personal access token limited to the portfolio repository, with **Contents: Read and write** permission.
3. Add the values from `.env.example` to Vercel's project environment variables. Set `NEXTAUTH_URL` to the deployed site URL, create a unique `NEXTAUTH_SECRET`, and add the OAuth app ID/secret and fine-grained token. Never commit secrets or put them in browser code.
4. Redeploy after setting environment variables. Sign in at `/admin` with the authorized GitHub account.

For local development, set the same values in `.env.local` and use `http://localhost:3000/api/auth/callback/github` as the OAuth callback URL for a local OAuth App.

The admin panel accepts PDF resumes up to 1.5 MB. Project edits and resume uploads are saved to GitHub and become public on the website after the automatic deployment finishes.

## Structure

```
src/
  app/
    layout.tsx       # fonts, SEO metadata, theme wrapper
    page.tsx          # assembles every section
    globals.css        # tokens, glass utilities, scrollbar
  components/          # one component per section
  lib/
    data.ts             # profile, skills, experience, and other content
    projects.json       # projects managed by the admin panel
    theme-provider.tsx  # dark/light mode context
  app/admin/            # private content-management screen
  app/api/admin/        # authenticated GitHub content updates
public/
  resume/               # downloadable resume PDF
```

## Deploying

This project is ready to deploy as-is on **Vercel** (recommended) or **Netlify**:

- **Vercel**: push to a GitHub repo, then import it at vercel.com/new. Zero config needed.
- **Netlify**: `npm run build`, set the publish directory to `.next` with the Next.js runtime plugin (Netlify auto-detects this for Next.js projects).

## Notes on the content

- The **Projects** section contains six data-project repositories and this portfolio. Descriptions are based on repository contents; datasets are not included in every project. For example, the E-commerce notebook expects a local Superstore CSV, and the fraud notebook does not currently report held-out evaluation metrics. Notebook scores and charts describe saved runs and may vary when rerun.
- The **Contact form** opens the visitor's email client with a pre-filled message (`mailto:`) — there's no backend, so nothing is stored or sent from the page itself. Swap in a form service (Formspree, Resend, etc.) if you want it to submit silently instead.
- No profile photo was provided, so the hero uses an animated "query → chart" visual instead of a photo placeholder. Swap in `next/image` with a real headshot in `Hero.tsx` whenever one is available.
