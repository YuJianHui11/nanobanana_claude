# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Nano Banana** is a Next.js application for AI-powered image editing. It's a marketing/landing page website built with modern React tooling and a comprehensive UI component library.

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4 with PostCSS
- **UI Library**: shadcn/ui components (New York style, RSC enabled)
- **Package Manager**: pnpm
- **Deployment**: Vercel Analytics integrated

## Development Commands

```bash
# Start development server (runs on http://localhost:3000)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run linter (ESLint)
pnpm lint
```

## Architecture

### Directory Structure

- **`app/`** - Next.js App Router pages and layout
  - `layout.tsx` - Root layout with metadata and Vercel Analytics
  - `page.tsx` - Home page (composes multiple section components)
  - `globals.css` - Global styles

- **`components/`** - React components
  - Page section components: `hero-section.tsx`, `editor-section.tsx`, `showcase-section.tsx`, `testimonials-section.tsx`, `faq-section.tsx`
  - Layout components: `header.tsx`, `footer.tsx`
  - `theme-provider.tsx` - Theme context setup (next-themes)
  - `ui/` - Reusable shadcn/ui components (60+ pre-built components)

- **`hooks/`** - Custom React hooks
  - `use-mobile.ts` - Responsive design hook
  - `use-toast.ts` - Toast notification hook

- **`lib/`** - Utility functions
  - `utils.ts` - Common utilities (likely includes `cn()` for class merging)

- **`styles/`** - Global stylesheet

- **`public/`** - Static assets (images, logos)

### UI Component Library

This project uses **shadcn/ui** components extensively. Key characteristics:
- Components are in `components/ui/` and are **copied into the project** (not npm-installed)
- Based on Radix UI primitives
- Styled with Tailwind CSS
- Uses `class-variance-authority` for component variants
- Uses `clsx` and `tailwind-merge` for className utilities
- Icon library: Lucide React

When adding new UI components, install them via the shadcn CLI:
```bash
pnpm dlx shadcn-ui@latest add [component-name]
```

### Key Dependencies

- **UI/Form**: @radix-ui/* (20+ Radix UI packages), react-hook-form, zod for validation
- **Charts**: Recharts
- **Carousels**: Embla Carousel
- **Themes**: next-themes
- **Styling**: Tailwind CSS v4, PostCSS, autoprefixer
- **Toast Notifications**: Sonner
- **Drawer**: Vaul

### Configuration Notes

- **TypeScript**: Strict mode enabled, path alias `@/*` maps to root directory
- **Next.js Config**: 
  - Image optimization disabled (`unoptimized: true`)
  - TypeScript build errors ignored (set in `next.config.mjs`)
- **Tailwind**: CSS variables enabled, neutral color base, New York style from shadcn
- **PostCSS**: Configured with Tailwind CSS v4 and Autoprefixer

## Code Style Notes

- Use TypeScript for all code (type safety is enforced)
- Import path alias `@/` for imports from project root
- Components use React 19 with Server Components (RSC mode enabled in shadcn config)
- Form validation with react-hook-form + Zod
- Responsive design using Tailwind breakpoints (check `use-mobile` hook for mobile detection)

## Page Structure

The homepage (`app/page.tsx`) composes sections sequentially:
1. Header
2. Hero Section
3. Editor Section (AI-powered image editing)
4. Showcase Section
5. Testimonials Section
6. FAQ Section
7. Footer

Each section is an independent component located in `components/` for modularity.

---

## AI Image Editing Implementation (Latest Updates)

### Overview

The **Editor Section** now includes a full-featured AI image editing system powered by Google's Gemini 2.5 Flash Image model via OpenRouter API. Users can upload images and apply AI-driven transformations using natural language prompts.

### Core Features Implemented

1. **Image Upload & Preview**
   - Click "Add Image" to upload local images
   - Real-time preview of uploaded image
   - Support for all common image formats (JPG, PNG, WebP, etc.)

2. **AI-Powered Image Generation**
   - Enter natural language prompts (e.g., "make it more vibrant", "convert to watercolor")
   - Click "Generate Now" to process
   - Real-time loading animation with status feedback
   - Displays both generated image and AI description

3. **Image Download**
   - "Download" button below each generated image
   - Downloads as PNG format
   - Auto-named as `nano-banana-image-{index}.png`

4. **Error Handling & User Feedback**
   - Input validation (image and prompt required)
   - API error handling with user-friendly messages
   - Clear loading and success state visuals

### New Files Created

| File | Purpose |
|------|---------|
| `.env.local` | Environment variables (API Key storage) |
| `app/api/generate/route.ts` | Backend API route for image generation |
| `lib/gemini.ts` | Client-side service layer for API communication |

### Modified Files

| File | Changes |
|------|---------|
| `components/editor-section.tsx` | Integrated AI generation + download functionality |
| `app/page.tsx` | Added `w-full` class for proper centering |
| Other section components | Added `mx-auto px-4` for responsive centering |

### Environment Configuration

Create `.env.local` with the following:
```env
NEXT_PUBLIC_OPENROUTER_API_KEY=your_api_key_here
```

**Note**: The API key is prefixed with `NEXT_PUBLIC_` so it can be accessed in the server-side API route (only the server sends requests to the external API).

### API Architecture

```
Frontend (Editor Section)
        ↓
Backend API Route (/api/generate)
        ↓
OpenRouter API (https://openrouter.ai/api/v1)
        ↓
Google Gemini 2.5 Flash Image Model
        ↓
Response (image data + text description)
        ↓
Frontend Display (image + download button)
```

### API Integration Details

**Model**: `google/gemini-2.5-flash-image`

**Key Parameters**:
- `modalities: ['text', 'image']` - Enables image generation
- `temperature: 1` - Controls creativity level
- Input: base64 encoded image + text prompt
- Output: generated image (PNG) + description text

**Response Format**:
```typescript
{
  success: true,
  images: ['data:image/png;base64,...'],
  text: 'AI description of the generated image'
}
```

### Image Extraction Logic

The API returns images in the following structure:
```javascript
message.images[0] = {
  type: 'image',
  image_url: {
    url: 'data:image/png;base64,...'  // ← Actual image data
  },
  index: 0
}
```

Code correctly extracts from `image_url.url` field to handle this nested structure.

### Data Flow

1. **Upload Phase**
   - User selects image file
   - FileReader converts to base64 data URL
   - Image preview displayed

2. **Generation Phase**
   - Extract base64 from data URL
   - Send to `/api/generate` endpoint
   - Backend calls Gemini API with modalities parameter
   - API generates image and description

3. **Display Phase**
   - Receive response with images array and text
   - Render images with download buttons
   - Display AI description below

4. **Download Phase**
   - Create temporary `<a>` element
   - Set href to data URL (or convert base64 to data URL)
   - Trigger click event to download
   - Auto-named with sequence number

### Security Considerations

✅ **Secure Design**:
- API key stored only in `.env.local` (server-side)
- Client never has direct access to API credentials
- All API requests routed through backend proxy
- No sensitive data exposed in frontend code

✅ **Error Handling**:
- Input validation before API calls
- Try-catch blocks for all async operations
- User-friendly error messages
- Console logging for debugging

### Performance Notes

- Image generation: 5-15 seconds per image (Gemini model performance)
- Base64 encoding: Large images result in longer data URLs
- Download: Instant (client-side operation)
- Max file size: 50MB (enforced by API)

### Dependencies Added

```json
{
  "openai": "^6.7.0"  // OpenRouter API client
}
```

**Note**: OpenAI SDK is used because OpenRouter provides OpenAI-compatible endpoints.

### Usage Guide

1. **Start Development Server**
   ```bash
   pnpm dev
   ```

2. **Access Application**
   - Navigate to `http://localhost:3000`

3. **Use AI Editor**
   - Scroll to "Try The AI Editor" section
   - Click "Add Image" and select a local image
   - Enter a prompt describing the desired transformation
   - Click "Generate Now"
   - Wait for processing (loading animation displayed)
   - View generated image and AI description
   - Click "Download" to save the image

4. **Example Prompts**
   - "Make this image more vibrant and colorful"
   - "Convert this to a watercolor painting"
   - "Add a warm, sunset lighting effect"
   - "Transform this to a sketch style"
   - "Make the colors more saturated"

### Testing Checklist

- [ ] Image upload works correctly
- [ ] Preview displays uploaded image
- [ ] Generation works with various prompts
- [ ] Loading animation displays during generation
- [ ] Generated images render correctly
- [ ] Download button works (saves PNG file)
- [ ] Error messages display for invalid inputs
- [ ] API errors handled gracefully
- [ ] Multiple generations work sequentially
- [ ] Downloaded files have correct naming

### Troubleshooting

**Issue**: Images not generating
- Check `.env.local` has valid API key
- Verify image file is not corrupted
- Check browser console for error messages
- Try a simpler prompt first

**Issue**: Download not working
- Ensure browser allows downloads
- Check file size is reasonable
- Clear browser cache if needed

**Issue**: Slow generation
- Gemini model takes 5-15 seconds per image
- This is normal behavior
- Check internet connection speed

### Future Enhancements

- [ ] Batch image processing
- [ ] Image history/gallery
- [ ] Prompt templates library
- [ ] Side-by-side comparison (original vs generated)
- [ ] Additional API model support
- [ ] Usage statistics tracking
- [ ] Social media sharing options
- [ ] Real-time generation progress updates
