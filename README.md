# Caris Medical Lab — Full Project Learning Guide

This document explains every concept, tool, package, and pattern used in this codebase. Read it top to bottom and you will understand everything happening in the project.

---

## Table of Contents

1. [What This Project Is](#1-what-this-project-is)
2. [How to Run It](#2-how-to-run-it)
3. [TypeScript](#3-typescript)
4. [React](#4-react)
5. [Next.js App Router](#5-nextjs-app-router)
6. [Tailwind CSS v4](#6-tailwind-css-v4)
7. [Framer Motion](#7-framer-motion)
8. [Lucide React Icons](#8-lucide-react-icons)
9. [Nodemailer Email](#9-nodemailer-email)
10. [Project File Structure](#10-project-file-structure)
11. [Component Architecture](#11-component-architecture)
12. [Data Layer](#12-data-layer)
13. [Utility Functions](#13-utility-functions)
14. [WhatsApp Integration](#14-whatsapp-integration)
15. [Contact Form and API Route](#15-contact-form-and-api-route)
16. [Environment Variables](#16-environment-variables)
17. [Images with next/image](#17-images-with-nextimage)
18. [Routing and Navigation](#18-routing-and-navigation)
19. [Animations Deep Dive](#19-animations-deep-dive)
20. [Key Patterns Used](#20-key-patterns-used)
21. [Glossary](#21-glossary)

---

## 1. What This Project Is

A full-stack website for **Caris Medical Laboratory**, a diagnostic lab in Lagos, Nigeria. Visitors can browse services, read health blog posts, book tests via WhatsApp, and send contact messages that arrive in the owner's Gmail inbox.

**Technology stack at a glance:**

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| Email | Nodemailer + Gmail |
| Deployment target | Vercel (or any Node.js host) |

---

## 2. How to Run It

```bash
# Install all packages
npm install

# Start the development server (hot reload)
npm run dev

# Build for production
npm run build

# Start the production server
npm start
```

The site runs at `http://localhost:3000`.

---

## 3. TypeScript

TypeScript is JavaScript with **types**. Types describe what shape a value has — preventing bugs at edit time rather than at runtime.

### Basic types

```ts
// Primitive types
const name: string = "Sunday";
const age: number = 30;
const active: boolean = true;

// Arrays
const phones: string[] = ["0811...", "0803..."];

// Union type — can be one of several values
type Status = "idle" | "sending" | "success" | "error";
const status: Status = "idle";
```

### Interfaces — describing object shapes

```ts
interface BlogPost {
  slug: string;       // required string
  title: string;
  views: number;
  tags: string[];     // array of strings
  author?: string;    // optional (the ? means it may be missing)
}
```

Every `interface` in `data/blog.ts`, `data/services.ts`, etc. describes the exact shape of a data object. TypeScript then checks every place that object is used.

### Generic types

```ts
// useState<T> — T is the type of the state value
const [status, setStatus] = useState<"idle" | "sending">("idle");
const [openIndex, setOpenIndex] = useState<number | null>(null);
```

The `<T>` is a **generic** — it makes a function work for any type while still being type-safe.

### Type assertions and `Record`

```ts
// Record<Key, Value> — an object whose keys are Key and values are Value
const iconMap: Record<string, React.ComponentType<...>> = {
  Droplets, ShieldCheck, Activity,
};
```

This says: `iconMap` is an object where every key is a string and every value is a React component.

### `React.ChangeEvent`

```ts
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
};
```

`React.ChangeEvent<HTMLInputElement>` types the event object that fires when an input changes.

---

## 4. React

React is a UI library for building component trees. Each component is a function that returns JSX (HTML-like syntax).

### Components

```tsx
// A simple component
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}
```

React renders these functions to HTML. When data changes, it re-renders only what needs updating.

### JSX

JSX looks like HTML inside JavaScript. Differences:
- `className` instead of `class`
- `style={{ color: "red" }}` (object, not string)
- `{expression}` to embed JavaScript
- Self-closing: `<Image />` not `<Image>`

### useState — local state

```tsx
const [count, setCount] = useState(0);
// count     → current value
// setCount  → function to update it (triggers a re-render)
```

When `setCount` is called, React re-renders the component with the new value.

### useEffect — side effects

```tsx
useEffect(() => {
  // Runs after render
  window.addEventListener("scroll", handler);

  return () => {
    // Cleanup: runs before the component unmounts
    window.removeEventListener("scroll", handler);
  };
}, []); // Empty array = run once on mount only
```

Used in `Navbar.tsx` to detect scroll and close the mobile menu on route change.

### Props

Props are inputs to a component, passed like HTML attributes:

```tsx
<SectionHeader tag="Our Services" title="What We Offer" centered />
// Inside SectionHeader:
function SectionHeader({ tag, title, centered = true }: Props) { ... }
```

### children prop

```tsx
function Card({ children }: { children: React.ReactNode }) {
  return <div className="card">{children}</div>;
}
// Usage:
<Card><p>Hello</p></Card>
```

`children` is whatever is placed between the opening and closing tags.

### Conditional rendering

```tsx
{status === "success" && <SuccessMessage />}
{isOpen ? <OpenContent /> : <ClosedContent />}
```

### Array rendering with .map()

```tsx
{services.map((service, index) => (
  <ServiceCard key={service.slug} service={service} />
))}
```

The `key` prop must be unique and stable — it helps React track which items changed. Never use the array index as a key if items can be reordered or filtered.

### Event handlers

```tsx
<button onClick={() => setOpen(!open)}>Toggle</button>
<form onSubmit={handleSubmit}>...</form>
<input onChange={handleChange} />
```

### "use client" directive

Files with `"use client"` at the top run in the browser. They can use `useState`, `useEffect`, event handlers, and browser APIs. Files without it are **Server Components** — they run only on the server during build/request.

---

## 5. Next.js App Router

Next.js is a framework built on top of React. The **App Router** is the modern way to structure pages.

### Folder = Route

```
app/
  page.tsx              →  /
  about/page.tsx        →  /about
  blog/page.tsx         →  /blog
  blog/[slug]/page.tsx  →  /blog/any-post-title
  services/[slug]/page.tsx  →  /services/any-service-name
  api/contact/route.ts  →  POST /api/contact
```

Any folder named `[something]` is a **dynamic segment** — the value in brackets is captured as a URL parameter.

### Reading dynamic params

```tsx
// In app/blog/[slug]/page.tsx
import { useParams } from "next/navigation";

const { slug } = useParams<{ slug: string }>();
// slug = "when-should-you-do-a-blood-test"
```

### layout.tsx — shared wrapper

`app/layout.tsx` wraps every page. This is where the `<Navbar>`, `<Footer>`, and `<FloatingWhatsApp>` live — they appear on every page automatically.

```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <Navbar />
        {children}   {/* each page renders here */}
        <Footer />
      </body>
    </html>
  );
}
```

### notFound() — 404 page

```tsx
if (!service) notFound();
```

Calling `notFound()` shows the nearest `not-found.tsx` file, or the default 404 page.

### API Routes

`app/api/contact/route.ts` is a **Route Handler**. It runs on the server and handles HTTP requests:

```ts
export async function POST(req: Request) {
  const body = await req.json();
  // Do server-side work (send email, query DB, etc.)
  return NextResponse.json({ success: true });
}
```

This is how the contact form sends an email without exposing the Gmail password to the browser.

### Static vs Dynamic pages

In the build output:
- `(Static)` — HTML generated at build time. Fast, cacheable.
- `(Dynamic)` — Generated on each request. Used for dynamic params and API routes.

### next/link — client-side navigation

```tsx
import Link from "next/link";
<Link href="/about">About</Link>
```

`Link` is like `<a>` but navigates without a full page reload — it only fetches the new page's JavaScript.

### Path aliases

`tsconfig.json` sets up `@/` as a shortcut to the project root:

```ts
import { AnimatedSection } from "@/components/ui/AnimatedSection";
// same as: import { AnimatedSection } from "../../components/ui/AnimatedSection";
```

---

## 6. Tailwind CSS v4

Tailwind is a **utility-first** CSS framework. Instead of writing CSS files, you apply pre-built classes directly in HTML/JSX.

### How it works

```tsx
<div className="flex items-center gap-4 bg-white rounded-xl p-6 shadow-lg">
```

Each class does exactly one thing:
- `flex` — `display: flex`
- `items-center` — `align-items: center`
- `gap-4` — `gap: 1rem`
- `rounded-xl` — `border-radius: 0.75rem`
- `p-6` — `padding: 1.5rem`

### Responsive prefixes

```tsx
<h1 className="text-3xl md:text-4xl lg:text-5xl">
```

- No prefix — all screen sizes
- `md:` — applies at 768px and above
- `lg:` — applies at 1024px and above

### State variants

```tsx
<button className="bg-red-600 hover:bg-red-700 active:scale-95 transition-colors">
```

- `hover:` — on mouse hover
- `focus:` — when element is focused
- `active:` — while being clicked

### Arbitrary values

When no built-in class exists, use brackets:

```tsx
className="pt-24.5"           // padding-top: 98px (Tailwind v4 fractional)
className="text-[#C62828]"    // exact hex color
className="w-[600px]"         // exact width
```

### Tailwind v4 differences from v3

This project uses **Tailwind v4**, which has a different setup:
- Uses `@tailwindcss/postcss` instead of `tailwindcss` directly in PostCSS
- Fractional spacing: `pt-24.5` = 98px (v3 did not support decimals)
- Configuration in `tailwind.config.ts` is similar but the PostCSS plugin is different

### The cn() utility

```ts
// lib/utils.ts
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// Usage — conditionally applies classes:
cn("px-4 py-2", isActive && "bg-red-50 text-[#C62828]", "rounded-lg")
```

`cn` filters out falsy values so they do not appear as the string `"false"` in className.

---

## 7. Framer Motion

Framer Motion is an animation library for React. It adds animations through special React components and props.

### motion.div — animatable wrapper

```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0, y: 24 }}    // starting state (invisible, 24px down)
  animate={{ opacity: 1, y: 0 }}     // end state (visible, original position)
  transition={{ duration: 0.55 }}    // how long the animation takes
>
  Content here
</motion.div>
```

Any HTML element can be made animatable: `motion.section`, `motion.button`, `motion.span`.

### whileInView — scroll-triggered animations

```tsx
<motion.div
  initial={{ opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{ duration: 0.55, ease: "easeOut" }}
>
```

- `whileInView` — applies the animate state when the element enters the viewport
- `viewport.once: true` — only animates once, not every time you scroll past
- `viewport.margin: "-50px"` — triggers 50px before fully visible

This is the `AnimatedSection` component pattern.

### whileHover and whileTap — interaction states

```tsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  Submit
</motion.button>
```

Scales up on hover, scales down on click — gives buttons physical feedback.

### AnimatePresence — exit animations

Normally React removes elements instantly. `AnimatePresence` lets them animate out:

```tsx
import { AnimatePresence } from "framer-motion";

<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}   // plays when removed
      transition={{ duration: 0.25 }}
    >
      Accordion content
    </motion.div>
  )}
</AnimatePresence>
```

Used in the FAQ accordion, navbar dropdown, and mobile menu.

### Rotating chevron with animate

```tsx
<motion.div animate={{ rotate: open ? 180 : 0 }}>
  <ChevronDown />
</motion.div>
```

When `open` changes, Framer Motion smoothly animates the rotation.

---

## 8. Lucide React Icons

Lucide is a library of clean SVG icons as React components.

```tsx
import { Phone, Mail, MapPin, Clock } from "lucide-react";

<Phone size={16} className="text-red-500" />
<Mail size={20} style={{ color: "#C62828" }} />
```

- `size` — sets width and height in pixels
- `className` — Tailwind classes for colour/margin
- `style` — inline styles (used for dynamic hex colours)

Icons render as `<svg>` elements, so they scale perfectly at any size and inherit colour from CSS.

---

## 9. Nodemailer Email

Nodemailer is a Node.js library for sending emails. It runs only on the server inside the API route.

### How it works in this project

```ts
// app/api/contact/route.ts
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

await transporter.sendMail({
  from: `"Caris Lab Website" <${process.env.GMAIL_USER}>`,
  to: process.env.GMAIL_USER,   // sends to yourself
  replyTo: email,               // reply goes to the visitor
  subject: `[Website Enquiry] ${subject} — ${name}`,
  html: `<div>...formatted HTML email...</div>`,
});
```

### Why App Password instead of Gmail password?

Google blocks direct password logins from third-party apps. An **App Password** is a 16-character code generated in your Google Account → Security → App Passwords. It grants limited access to send email only.

### Why is this in an API route?

The Gmail credentials must never reach the browser. By routing through an API endpoint, the credentials stay on the server where environment variables are safe.

---

## 10. Project File Structure

```
caris-medical-lab/
├── app/                        Next.js App Router pages
│   ├── layout.tsx              Root layout (Navbar, Footer, global meta)
│   ├── globals.css             Global styles and Tailwind directives
│   ├── page.tsx                Home page /
│   ├── about/page.tsx          /about
│   ├── blog/page.tsx           /blog
│   ├── blog/[slug]/page.tsx    /blog/:slug (dynamic)
│   ├── services/page.tsx       /services
│   ├── services/[slug]/page.tsx  /services/:slug (dynamic)
│   ├── book/page.tsx           /book
│   ├── contact/page.tsx        /contact
│   ├── faq/page.tsx            /faq
│   ├── tests/page.tsx          /tests
│   ├── privacy/page.tsx        /privacy
│   ├── terms/page.tsx          /terms
│   └── api/contact/route.ts    POST /api/contact (email sender)
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          Fixed top navigation bar
│   │   ├── Footer.tsx          Site footer
│   │   └── FloatingWhatsApp.tsx  Floating WhatsApp button
│   ├── ui/                     Shared reusable components
│   │   ├── AnimatedSection.tsx   Scroll-triggered fade-in wrapper
│   │   ├── Breadcrumb.tsx        Home > Page > Sub-page nav trail
│   │   ├── BookingCTA.tsx        Dark "Ready to Book?" sidebar card
│   │   ├── FAQAccordionItem.tsx  Expandable FAQ item
│   │   ├── Logo.tsx              Caris logo (light/dark variants)
│   │   ├── SectionHeader.tsx     Tag + h2 + subtitle block
│   │   └── SocialIcons.tsx       Social media SVG icons
│   ├── home/                   Home page section components
│   │   ├── Hero.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── WhyChoose.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── FeaturedTests.tsx
│   │   ├── Testimonials.tsx
│   │   ├── BlogPreview.tsx
│   │   └── CTABanner.tsx
│   └── about/                  About page section components
│       ├── AboutHero.tsx
│       ├── AboutStats.tsx
│       ├── OurStory.tsx
│       ├── BloodBankSection.tsx
│       ├── MissionVision.tsx
│       ├── CoreValues.tsx
│       ├── TeamSection.tsx
│       └── Certifications.tsx
│
├── data/                       Static content
│   ├── blog.ts                 Blog posts, authors, categories
│   ├── faqs.ts                 FAQ questions and answers
│   ├── services.ts             Lab services with tests and highlights
│   ├── team.ts                 Team member profiles
│   ├── testimonials.ts         Customer testimonials
│   └── tests.ts                Individual lab test details
│
├── lib/
│   └── utils.ts                Shared helper functions and constants
│
├── public/                     Static assets (images, SVGs)
│
├── .env.local                  Secret environment variables (not committed to git)
├── next.config.ts              Next.js configuration
├── tailwind.config.ts          Tailwind theme customisation
└── tsconfig.json               TypeScript configuration
```

---

## 11. Component Architecture

### What is a component?

A component is a self-contained piece of UI. It takes inputs (props) and returns HTML. Components compose together like LEGO bricks.

### Types of components in this project

**Layout components** — appear on every page via `layout.tsx`:
- `Navbar` — the fixed header with navigation links
- `Footer` — links, contact info, newsletter form
- `FloatingWhatsApp` — the green chat button fixed to the bottom-right corner

**Shared UI components** — reused across multiple pages:
- `AnimatedSection` — wraps any content to give it a scroll-triggered fade-in
- `Breadcrumb` — "Home > Services > Blood Tests" trail — used on 7 pages
- `BookingCTA` — the dark "Ready to Book?" card — used on services and blog pages
- `FAQAccordionItem` — expandable question/answer — used on `/faq` and `/services/[slug]`
- `SectionHeader` — consistent tag + title + subtitle heading block
- `Logo` — Caris logo that switches between light and dark variants

**Page-specific components** — live in `components/home/` or `components/about/`:
- Each is a large section extracted into its own file
- `app/about/page.tsx` is now just 18 lines — it imports and assembles 8 sub-components

### Why extract components?

1. **Readability** — a 560-line file is hard to navigate; 8 focused files of ~60 lines each are easy
2. **Reusability** — `FAQAccordionItem` is used in two places; one change fixes both
3. **Team collaboration** — two developers can edit different components without conflicts
4. **Testing** — small components are easier to test in isolation

---

## 12. Data Layer

All static content lives in `data/`. These are plain TypeScript files that export arrays and objects.

### Example: services.ts

```ts
export interface Service {
  slug: string;
  title: string;
  description: string;
  image: string;
  iconName: string;
  iconColor: string;
  bgColor: string;
  highlights: string[];
  tests?: string[];   // optional — the ? means it might not exist
}

export const services: Service[] = [
  {
    slug: "blood-tests",
    title: "Blood Tests",
    // ...
  },
];

// Helper: find one service by its URL slug
export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
```

### Why keep data separate from components?

- **Single source of truth** — update a service in one place, every page updates automatically
- **Type safety** — the interface ensures no typos or missing fields
- **Easier to maintain** — content can be updated without touching component logic

---

## 13. Utility Functions

`lib/utils.ts` contains shared helper functions used across many files.

### buildWhatsAppUrl

```ts
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/2349118405139?text=${encoded}`;
}
```

`encodeURIComponent` converts spaces and special characters to be safe in a URL.

### buildBookingMessage

Builds a formatted multi-line WhatsApp message from booking form data:

```ts
buildBookingMessage({ service: "Full Blood Count", name: "Sunday", phone: "0812..." })
// Returns:
// "Hello Caris Lab, I would like to book a test.
// Test: Full Blood Count
// Name: Sunday
// Phone: 0812..."
```

### cn (class names)

```ts
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

// Example:
cn("px-4 py-2", isActive && "bg-red-50", "rounded-lg")
// If isActive is false: "px-4 py-2 rounded-lg"
// If isActive is true:  "px-4 py-2 bg-red-50 rounded-lg"
```

### Constants

```ts
export const LAB_ADDRESS = "57 Odunsi Street, Bariga, Lagos, Nigeria";
export const LAB_EMAIL = "info@carismedicallab.com";
```

Single source of truth for business info — change once, updates everywhere.

---

## 14. WhatsApp Integration

WhatsApp's click-to-chat feature works via a URL:

```
https://wa.me/<phone>?text=<encoded-message>
```

When opened on a phone, it opens WhatsApp with the number pre-filled. On desktop, it opens WhatsApp Web.

Every "Book Now" button and "Chat With Us" link uses `buildWhatsAppUrl()`. The booking form (`/book`) builds a fully structured message with the patient's details and opens WhatsApp with that message pre-filled — staff see the booking arrive as a formatted chat message.

---

## 15. Contact Form and API Route

### How the form works end-to-end

1. User fills the form in `app/contact/page.tsx`
2. User clicks Submit — `handleSubmit` runs:
   ```ts
   const res = await fetch("/api/contact", {
     method: "POST",
     headers: { "Content-Type": "application/json" },
     body: JSON.stringify(form),
   });
   ```
3. The browser sends an HTTP POST to `/api/contact`
4. `app/api/contact/route.ts` runs on the server, reads the body, calls Nodemailer
5. Nodemailer sends the email via Gmail SMTP
6. The API returns `{ success: true }` — the form shows a success state

### Why not send email directly from the browser?

The Gmail App Password would be visible to anyone who views page source. Routing through an API endpoint keeps the credentials server-side.

### async/await — handling asynchronous operations

Sending an email takes time (network round-trip). `async/await` lets you write it like synchronous code:

```ts
try {
  const res = await fetch("/api/contact", { ... }); // wait for response
  const data = await res.json();                     // wait for JSON parsing
  setStatus("success");
} catch (err) {
  setStatus("error");
}
```

---

## 16. Environment Variables

Environment variables are settings that live outside your code — used for secrets or values that differ between environments.

### .env.local — local secrets

```
GMAIL_USER=sundayonyema33@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
```

This file is never committed to git (listed in `.gitignore`). It only exists on your machine.

### How Next.js uses them

```ts
process.env.GMAIL_USER           // "sundayonyema33@gmail.com"
process.env.GMAIL_APP_PASSWORD   // "xxxx xxxx xxxx xxxx"
```

- Variables **without** `NEXT_PUBLIC_` are server-only (safe for secrets)
- Variables **with** `NEXT_PUBLIC_` are exposed to the browser (use only for non-secret values)

### In production

On Vercel, add these in the hosting dashboard under Environment Variables. The server injects them at runtime.

---

## 17. Images with next/image

`next/image` is a React component wrapping `<img>` with automatic optimisations:

```tsx
import Image from "next/image";

// Fixed dimensions
<Image
  src="/caris-logo-real.png"
  alt="Caris Medical Lab logo"
  width={160}
  height={40}
/>

// Fill parent container (parent must have position: relative)
<div className="relative h-64">
  <Image
    src={teamMember.image}
    alt={teamMember.name}
    fill
    className="object-cover object-top"
  />
</div>
```

### What it does automatically

- **WebP conversion** — serves smaller modern format to supporting browsers
- **Lazy loading** — images below the fold load only when scrolled to
- **Correct sizing** — generates multiple sizes and serves the right one for the screen
- **Priority loading** — add `priority` to above-the-fold hero images to load immediately

### Remote images require an allow list

Remote image URLs must be allowed in `next.config.ts`:

```ts
images: {
  remotePatterns: [
    { protocol: "https", hostname: "images.unsplash.com" },
    { protocol: "https", hostname: "picsum.photos" },
  ],
},
```

---

## 18. Routing and Navigation

### File-based routing

Every `page.tsx` file is a route. URL path matches folder structure:

```
app/services/page.tsx          →  /services
app/services/[slug]/page.tsx   →  /services/blood-tests
                                   /services/hormonal-tests
```

### usePathname — current URL

```tsx
import { usePathname } from "next/navigation";
const pathname = usePathname(); // "/services/blood-tests"

// Used in Navbar to highlight the active link:
const isActive = pathname === link.href ||
  (link.href !== "/" && pathname.startsWith(link.href));
```

### useParams — URL parameters

```tsx
import { useParams } from "next/navigation";
const { slug } = useParams<{ slug: string }>();
// slug = "blood-tests"
```

### notFound() — 404 handling

If a slug does not exist in the data, `notFound()` is called, which displays the 404 page instead of crashing.

### Link vs a

| `<a href="...">` | `<Link href="...">` |
|---|---|
| Full page reload | Client-side navigation (no reload) |
| Use for external URLs | Use for internal pages |
| Use for `mailto:` and `tel:` | — |

---

## 19. Animations Deep Dive

### The AnimatedSection component

Every section on the site that fades in as you scroll uses this component:

```tsx
// components/ui/AnimatedSection.tsx
export function AnimatedSection({ children, delay = 0, direction = "up" }: Props) {
  const initial = {
    opacity: 0,
    y: direction === "up" ? 24 : 0,
    x: direction === "left" ? -24 : direction === "right" ? 24 : 0,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

Usage:

```tsx
// Fade up (default)
<AnimatedSection><ServiceCard /></AnimatedSection>

// Slide from right with delay
<AnimatedSection direction="right" delay={0.2}><Image /></AnimatedSection>

// Stagger children with incremental delays
{items.map((item, i) => (
  <AnimatedSection key={item.id} delay={i * 0.08}>
    <Card item={item} />
  </AnimatedSection>
))}
```

`delay={i * 0.08}` means: first card at 0s, second at 80ms, third at 160ms — a cascading stagger effect.

### Hover lift effect

```tsx
<motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
  <Card />
</motion.div>
```

Cards lift 4px upward on hover, giving depth to the layout.

### Mobile menu slide-in

```tsx
<motion.div
  initial={{ opacity: 0, x: "100%" }}    // starts off-screen right
  animate={{ opacity: 1, x: 0 }}         // slides to position
  exit={{ opacity: 0, x: "100%" }}       // slides back out
  transition={{ type: "spring", damping: 28, stiffness: 260 }}
>
```

`type: "spring"` uses physics-based animation — it slightly overshoots before settling, which feels natural.

---

## 20. Key Patterns Used

### Compound component pattern

`app/about/page.tsx` is only 18 lines. It imports and assembles 8 section components. Each section is independently maintained.

### Data-driven rendering

Instead of writing the same card HTML 6 times for 6 services:

```tsx
{services.map((service, i) => (
  <ServiceCard key={service.slug} service={service} delay={i * 0.08} />
))}
```

Add a new service to `data/services.ts` — it automatically appears on the services page, in the footer, and in the navbar dropdown.

### Controlled forms

Form inputs whose values are controlled by React state:

```tsx
const [form, setForm] = useState({ name: "", email: "", message: "" });

<input
  value={form.name}
  onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
/>
```

React always knows the current value. You can validate, transform, or preview it at any time.

### Computed spread update

```tsx
setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
```

`...prev` copies all existing fields. `[e.target.name]` uses the input's `name` attribute as the key. This single handler updates any field in the form.

### Loading / success / error state machine

```tsx
type Status = "idle" | "sending" | "success" | "error";
const [status, setStatus] = useState<Status>("idle");
```

The form UI renders differently for each status:
- `idle` — show the form
- `sending` — disable button, show spinner
- `success` — show success message
- `error` — show error message with retry

---

## 21. Glossary

| Term | Meaning |
|---|---|
| Component | A reusable piece of UI — a function that returns JSX |
| Props | Inputs passed to a component (like function arguments) |
| State | Data managed inside a component that can change over time |
| Hook | A React function starting with `use` that adds capabilities to components |
| JSX | JavaScript XML — HTML-like syntax inside `.tsx` files |
| TypeScript | JavaScript with static types that catch errors at edit time |
| Interface | A TypeScript description of an object's shape |
| Generic | A type that works for any type: `useState<T>`, `Array<T>` |
| Server Component | A Next.js component that runs only on the server (no "use client") |
| Client Component | A Next.js component that runs in the browser (needs "use client") |
| App Router | Next.js routing system based on the `app/` folder structure |
| Dynamic route | A route with a variable segment: `[slug]` |
| API Route | A server-side endpoint inside `app/api/` that handles HTTP requests |
| Environment variable | A value stored outside your code in `.env.local` or hosting config |
| Utility-first CSS | Tailwind's approach: compose styles from small single-purpose classes |
| Framer Motion | Animation library for React |
| AnimatePresence | Framer Motion wrapper that enables exit (unmount) animations |
| Nodemailer | Node.js email-sending library used in the contact API route |
| App Password | A Google-generated password for third-party app email access |
| WhatsApp click-to-chat | Opening WhatsApp with a pre-filled message via `https://wa.me/` URL |
| Slug | A URL-friendly version of a title: "Blood Tests" becomes `blood-tests` |
| dangerouslySetInnerHTML | React prop to render raw HTML strings (used for blog post content) |
| fill prop (Image) | Makes `next/image` fill its container instead of having fixed dimensions |
| notFound() | Next.js function that renders the 404 page |
| encodeURIComponent | Converts a string to be safe in a URL (space becomes `%20`) |
| async/await | JavaScript syntax for writing asynchronous code in a synchronous style |
| Stagger animation | Animating list items with increasing delays so they appear one by one |
| Spring animation | Physics-based animation that overshoots slightly before settling |
| Breadcrumb | Navigation trail showing current page location: Home > Blog > Article |
| Controlled input | An input whose value is managed by React state |
| cn() | Utility to conditionally combine Tailwind class names without falsy values |
