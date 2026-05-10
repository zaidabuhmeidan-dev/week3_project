# Week 4: Component Architecture

## Component Tree

RootLayout
- Header
  - Nav
- Main Page
  - ThemeToggle
  - Hero
  - Hero
  - Hero
- Footer

## Component Notes

### Header
- Reusable layout component
- Contains navigation bar
- Server Component

### Nav
- Handles page navigation
- Uses Next.js Link component
- Server Component

### Hero
- Reusable content component
- Receives props for title and description
- Server Component

### ThemeToggle
- Uses useState and useEffect
- Saves theme preference using localStorage
- Client Component

### Footer
- Shared footer component
- Displays project information
- Server Component

## State Ownership

- Theme state is managed inside ThemeToggle
- localStorage persists the selected theme
- Hero components receive data through props