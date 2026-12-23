# Gerador e Validador de CPF/CNPJ

A modern Brazilian-focused CPF and CNPJ generator and validator website built with Astro, Tailwind CSS, and TypeScript.

## Overview

This project (freegeradordecpf.com) is a web application for generating and validating Brazilian CPF (individual taxpayer registry) and CNPJ (corporate taxpayer registry) numbers. It features:

- **CPF Generator** with state (UF) filtering, formatting toggle, and copy functionality
- **CNPJ Generator** with Matriz/Filial option
- **Real-time validator** with visual feedback
- **History list** stored in localStorage
- **Dark/light mode** with system preference detection
- **PWA support** with service worker for offline functionality
- **AdSense-compliant legal disclaimer**
- **Educational content** about CPF/CNPJ algorithms

## Tech Stack

- **Astro** 7.4.13 - Static site generator
- **Tailwind CSS** 3.x - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Development server and bundler

## Project Structure

```
src/
├── components/
│   ├── AdContainer.astro      # Ad placeholder containers
│   ├── Disclaimer.astro       # Legal disclaimer banner
│   ├── GeneratorCard.astro    # CPF/CNPJ generator UI
│   ├── HistoryList.astro      # localStorage history component
│   ├── ThemeToggle.astro      # Dark/light mode toggle
│   └── ValidatorCard.astro    # CPF/CNPJ validator UI
├── layouts/
│   ├── Layout.astro           # Main layout with header/footer
│   └── RootLayout.astro       # Root HTML layout
├── pages/
│   ├── index.astro            # Main page
│   └── about.astro            # Educational content
├── styles/
│   └── globals.css            # Tailwind imports + custom styles
├── utils/
│   ├── cpf.ts                 # CPF generation/validation logic
│   └── cnpj.ts                # CNPJ generation/validation logic
└── service-worker.ts          # PWA service worker
```

## Development

### Prerequisites

- Node.js >= 22.23.4
- npm or pnpm

### Commands

| Command | Action |
|---------|--------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at `localhost:4321` |
| `npm run build` | Build production site to `./dist/` |
| `npm run preview` | Preview production build |

### Background Server Mode

When starting the dev server, use background mode:

```bash
npm run dev
```

Manage the background server:
- `npx astro dev stop` - Stop the dev server
- `npx astro dev status` - Check server status
- `npx astro dev logs` - View server logs

## Design System (Brazil-Optimized)

**Colors:**
- Primary: `#1a56a8` (Brazil blue - professional, trustworthy)
- Success: `#27ae60` (Green for valid)
- Error: `#c0392b` (Red for invalid)
- Canvas: `#f5f5f5` (Light grey background)
- Text: `#333333` (Dark readable text)

**Typography:**
- Headings: Inter or Roboto
- Body: Inter, Roboto, Segoe UI
- Code: Monospace

**Spacing:** 4px base system (xxs:4, xs:8, sm:12, md:16, lg:24, xl:32, 2xl:40, 3xl:64, 4xl:96, section:128)

## Key Features

### CPF Generation
- Generates 9 random digits
- Calculates 2 check digits using modulo 11
- Maps 9th digit to Brazilian state (UF)
- Supports formatting toggle (XXX.XXX.XXX-XX)
- State filter for specific origin

### CNPJ Generation
- Generates base digits
- Calculates check digits using modulo 11
- Supports Matriz (0001) or Filial (random branch)
- Formats as XX.XXX.XXX/0001-XX

### Real-time Validation
- Strips formatting on input
- Calculates and compares check digits
- Displays state if valid CPF
- Instant visual feedback (green check/red X)

### PWA Support
- `public/manifest.webmanifest` - App metadata
- `public/service-worker.js` - Offline caching
- Install prompt for desktop/mobile

## Algorithm Details

### CPF Check Digit Calculation (Modulo 11)

1. **First digit**: Multiply first 9 digits by weights 10 to 2, sum products, divide by 11
   - If remainder < 2, digit = 0; else digit = 11 - remainder

2. **Second digit**: Multiply first 10 digits (incl. first check) by weights 11 to 2
   - Same calculation as above

### CNPJ Check Digit Calculation (Modulo 11)

1. **First digit**: Use weights [5,4,3,2,9,8,7,6,5,4,3,2] for first 12 digits
2. **Second digit**: Use weights [6,5,4,3,2,9,8,7,6,5,4,3,2] for first 13 digits

## Contributing

1. Create a new branch for your changes
2. Run `npm run build` to verify no errors
3. Test all features manually
4. Commit with clear, descriptive messages
5. Push and open a pull request

## License

This project is open source and available for educational purposes.
