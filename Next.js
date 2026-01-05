my-ai-creator-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth-protected routes
│   │   ├── dashboard/            # Dashboard page
│   │   ├── generator/            # Generator page
│   │   ├── editor/[id]/          # Editor page (dynamic for project ID)
│   │   └── profile/              # Profile/Billing page
│   ├── api/                      # API routes (Server Actions)
│   │   ├── auth/                 # Clerk auth callbacks
│   │   ├── generate/             # AI generation endpoint
│   │   ├── projects/             # CRUD for projects
│   │   └── stripe/               # Stripe webhooks
│   ├── globals.css               # Tailwind + custom styles (dark mode default)
│   ├── layout.tsx                # Root layout with ClerkProvider, dark mode
│   ├── page.tsx                  # Landing page
│   └── pricing/                  # Pricing page
├── components/                   # Reusable UI components
│   ├── ui/                       # Base UI (buttons, modals, etc.)
│   ├── editor/                   # Editor-specific (canvas, layers)
│   ├── generator/                # Generator-specific (prompts, styles)
│   └── layout/                   # Layout components (header, footer)
├── lib/                          # Utilities
│   ├── auth.ts                   # Clerk auth helpers
│   ├── db.ts                     # Supabase client
│   ├── stripe.ts                 # Stripe helpers
│   ├── ai.ts                     # OpenAI DALL-E integration
│   └── utils.ts                  # General utils (e.g., image upload)
├── public/                       # Static assets (icons, samples)
├── tailwind.config.js            # Tailwind config with dark mode
├── next.config.js                # Next.js config (image optimization, etc.)
├── package.json                  # Dependencies (next, tailwind, framer-motion, clerk, supabase, stripe, openai)
└── README.md                     # Setup instructions