# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, equally weighted:
- **Recruiters / HR** screening frontend candidates. Job: judge fit quickly, download the resume PDF, reach out.
- **Freelance clients** (business owners needing a website). Job: see proof of shipped work, then send a message through the Contact form.

## Product Purpose

Personal portfolio for Thanawat Pakdeemai, Frontend Developer. Success = a recruiter downloads the resume or a client sends a contact message.

## Positioning

A frontend developer with shipped Web3 and AI work: MetaMask wallet auth with NextAuth, crypto deposit/withdraw reward features on the company's NAKA token, and a unified AI prompt platform integrating Claude, Gemini and ChatGPT. This sits on top of CMS sites for large Thai brands (King Power Mahanakhon, BDMS, Viriyah Insurance, Naraya).

## Operating Context

Visitors arrive from a job application, LinkedIn or a shared link, often on mobile. They scan, open the Resume or Portfolio tab, and download the PDF or use Contact.

## Capabilities and Constraints

- Next.js 16 App Router; four tabs routed as `/`, `/resume`, `/portfolio`, `/contact` (must keep).
- Profile side card with photo, name, role and contact/social list (must keep).
- Contact form sends email via EmailJS server action; resume PDF download at `/document/Resume-ThanawatPakdeemai.pdf` (both must keep working).
- Content lives in `app/features/*/constants/`.

## Brand Commitments

- Palette stays black, yellow and gold (user requirement).
- Name: Thanawat Pakdeemai. Role label: Frontend Developer.

## Evidence on Hand

- Work history and education: `app/features/resume/constants/resume.tsx`.
- Services and skills: `app/features/aboutMe/constants/aboutMe.tsx`.
- Six live side projects with thumbnails: `app/features/portfolio/constants/portfolio.tsx`, `public/product/`.
- Profile photos: `public/avatar/`. Resume: `public/document/`.
- No testimonials, client logos or metrics beyond the "SEO score 100/100" claim in the resume; do not invent any.

## Product Principles

1. Get the resume and the contact route in front of the visitor within seconds, on any screen.
2. Lead with the Web3 + AI work; it is the differentiator.
3. Show real, shipped work over self-description.
4. Use only real content; never pad with invented claims.
