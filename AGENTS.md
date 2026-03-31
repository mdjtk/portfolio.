# Agent Guidelines for Portfolio Project

## Project Overview

This is a Next.js 16 portfolio website for MIDLAJ THONIKKADAVAN, a Senior Full Stack Developer. The project uses:
- Next.js 16.2.1 with App Router
- TypeScript (strict mode)
- Tailwind CSS v4
- Contentlayer for MDX blog content
- Framer Motion for animations
- next-themes for dark mode

## Build/Lint/Test Commands

```bash
# Development
npm run dev              # Start dev server on http://localhost:3000

# Production
npm run build            # Build for production
npm run start            # Start production server

# Linting
npm run lint             # Run ESLint (uses eslint-config-next)
```

> **Note:** This project does not have a dedicated test suite configured.

## Code Style Guidelines

### TypeScript
- Use strict TypeScript mode (enabled in tsconfig.json)
- Prefer explicit types for function parameters and return values
- Use `interface` for object shapes and `type` for unions/primitives
- Avoid `any` type; use `unknown` when type is truly unknown

### React Components
- Use functional components with PascalCase exports
- Mark client components with `"use client"` directive at top
- Use `Readonly<{...}>` pattern for Readonly props in root layouts
- Prefer composition over prop drilling

### Imports
- Use path aliases: `@/*` maps to project root
- Contentlayer imports: `contentlayer/generated`
- Order: React/Next imports → External libs → Internal components → Types → Styles

```tsx
// Example import order
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "@/types";
```

### Naming Conventions
- Components: PascalCase (`HeroSection`, `BlogCard`)
- Functions/Variables: camelCase (`handleClick`, `isLoading`)
- Constants: SCREAMING_SNAKE_CASE (`MAX_ITEMS`)
- CSS classes: kebab-case (`text-center`, `bg-primary`)
- Files: kebab-case for utilities, PascalCase for components

### File Structure
```
app/                    # Next.js App Router pages
  blog/                # Blog routes
  layout.tsx           # Root layout
  page.tsx             # Home page
components/
  sections/            # Page section components
  ui/                  # Reusable UI components
  theme-provider.tsx   # Theme wrapper
lib/
  utils.ts             # Utility functions (cn helper)
content/
  blog/                # MDX blog posts
contentlayer.config.ts # Contentlayer configuration
```

### CSS/Styling
- Use Tailwind CSS v4 with `@import "tailwindcss"`
- Custom CSS variables in `globals.css` for theming:
  - `--p-bg`, `--p-bg2`, `--p-bg3` for backgrounds
  - `--p-text`, `--p-muted` for text colors
  - `--p-accent`, `--p-accent2`, `--p-accent3` for accents
- Dark mode via `next-themes` with `dark` class
- Use CSS custom properties instead of hardcoded colors

### Framer Motion
- Use `motion` components with `initial`, `animate`, `transition` props
- Common pattern for entrance animations:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
>
```

### Error Handling
- Use try-catch for async operations
- Provide user-friendly error messages
- Use optional chaining (`?.`) to prevent runtime errors

### Contentlayer
- Blog posts stored in `content/blog/*.mdx`
- Frontmatter fields: `title`, `date`, `tags`, `excerpt`
- Use computed fields for `slug` and `readingTime`
- Generated types in `.contentlayer/generated`

## Architecture Notes

### Theme System
- Uses CSS custom properties with `next-themes`
- Variables defined in `:root` and `.dark` in globals.css
- `ThemeProvider` wraps the application with dark mode support

### Performance Considerations
- Client components only when necessary (interactivity, hooks)
- Use `dynamic` imports for heavy components if needed
- Optimize images with Next.js Image component

### Key Dependencies
- `framer-motion`: Animations
- `lucide-react`: Icons
- `clsx` + `tailwind-merge`: ClassName utility (`cn()`)
- `contentlayer`: MDX blog processing
- `rehype-pretty-code`: Syntax highlighting for code blocks
- `shiki`: Code syntax highlighting

## Working with This Codebase

1. **Adding new sections**: Create in `components/sections/` and import in `app/page.tsx`
2. **Adding UI components**: Create in `components/ui/` with descriptive names
3. **Adding blog posts**: Create MDX files in `content/blog/` with frontmatter
4. **Styling**: Use Tailwind utilities; add custom CSS in `globals.css` only when Tailwind can't handle it
5. **Dark mode**: Test changes in both light and dark themes
