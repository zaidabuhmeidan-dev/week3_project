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
## Midterm Architectural Decisions

### Semantic HTML
I used semantic HTML elements like navigation sections, forms, buttons, and headings instead of only generic div elements. This improves accessibility and helps screen readers understand the structure of the website.

### Design System
I used a consistent color palette and spacing system across the navigation bar, buttons, and footer to create a clean and professional interface on both desktop and mobile devices.

### React Instead of Vanilla JavaScript
I chose React and Next.js instead of plain JavaScript because reusable components make the project easier to maintain and scale without rewriting the same code multiple times.

### Component Architecture
I separated the project into reusable components like the navigation bar and footer. This keeps the project organized and allows updates to be made from one location.
# Week 7: Async & Loading States

## Data Source
I chose the JSONPlaceholder API because it is free, reliable, and does not require authentication. This allowed me to focus on implementing asynchronous data fetching and user experience improvements instead of API configuration.

## Three-State UI
The page handles three different states:
- Loading: Displays a skeleton screen while data is being fetched.
- Success: Displays user information returned from the API.
- Error: Displays an error message when the API request fails.

## Refresh Control
A refresh button was added to allow users to request updated data without reloading the page. The button becomes disabled while a refresh is in progress to prevent duplicate requests.

## Accessibility
The project includes support for prefers-reduced-motion. Users who disable animations in their operating system settings will experience reduced animation and transition effects. This improves accessibility for users with motion sensitivity and vestibular disorders.

## Motion Design Decisions
The skeleton screen was used as functional motion because it communicates that content is loading and improves perceived performance. Decorative animations were intentionally avoided to keep the interface simple and focused on content.