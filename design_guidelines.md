# GCash Transactions Dashboard - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based (Shopify/Unify Dropshipping SaaS Dashboard)
**Component Foundation:** Shadcn UI + Tailwind CSS
**Design Philosophy:** Clean, professional, data-focused interface with modern SaaS aesthetics

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Background: 0 0% 100% (pure white)
- Surface/Cards: 0 0% 98% (subtle gray)
- Border: 214 32% 91% (soft blue-gray)
- Primary: 222 47% 11% (dark navy - Shopify-inspired)
- Primary Foreground: 0 0% 98%
- Accent: 142 76% 36% (success green for positive transactions)
- Destructive: 0 84% 60% (red for expenses/deletes)
- Muted: 214 32% 91%
- Muted Foreground: 215 16% 47%

**Dark Mode:**
- Background: 222 47% 11% (deep navy)
- Surface/Cards: 217 33% 17% (elevated dark blue)
- Border: 217 33% 25%
- Primary: 0 0% 98%
- Primary Foreground: 222 47% 11%
- Accent: 142 71% 45% (brighter success green)
- Destructive: 0 84% 60%
- Muted: 217 33% 25%
- Muted Foreground: 215 20% 65%

### B. Typography

**Font Families:**
- Primary: 'Inter', system-ui, sans-serif (clean, professional)
- Mono: 'JetBrains Mono', monospace (for amounts/numbers)

**Hierarchy:**
- Page Headers: text-3xl font-bold (32px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles: text-lg font-medium (18px)
- Body Text: text-sm (14px)
- Amounts/Numbers: font-mono text-base font-semibold
- Labels/Meta: text-xs text-muted-foreground (12px)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section gaps: gap-4 to gap-8
- Page margins: px-4 md:px-8
- Card spacing: space-y-4

**Grid System:**
- Dashboard stats: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Transaction list: Single column with responsive table
- Sidebar + Main: flex with aside w-64 on desktop, drawer on mobile

### D. Component Library

**Navigation:**
- Sidebar (Desktop): Fixed left sidebar, w-64, dark background (222 47% 11%), white icons/text
- Mobile Header: Sticky top bar with hamburger menu triggering slide-out drawer
- Logo placement: Top of sidebar with app name "GCash Tracker"
- Navigation items: Hover state with subtle background (217 33% 17%)

**Dashboard Cards:**
- Stats Cards: White/dark surface with rounded-lg, border, shadow-sm
- Content: Icon (32px) + Label (text-sm muted) + Value (text-2xl font-bold mono) + Change indicator (↑/↓ with percentage)
- Grid: 4 cards showing Total Balance, Income, Expenses, Transaction Count
- Use icons from Lucide React (Wallet, TrendingUp, TrendingDown, Receipt)

**Transaction List:**
- Table component with alternating row backgrounds (hover states)
- Columns: Date | Description | Category | Amount (right-aligned mono) | Actions
- Mobile: Card-based layout stacking transaction details
- Pagination: Bottom pagination with items per page selector (10, 25, 50, 100)
- Virtual scrolling for 50+ items

**Forms & Inputs:**
- Add Transaction Modal: Full-screen on mobile, centered modal on desktop
- Input fields: Shadcn Input components with labels above
- Category selector: Dropdown with icons (Food, Transport, Bills, Salary, etc.)
- Amount input: Large, mono font with ₱ prefix
- Date picker: Calendar component from Shadcn
- Submit button: Primary color, full-width on mobile

**Alerts & Notifications:**
- SweetAlert2 for confirmations (delete, logout)
- Toast notifications (Shadcn Sonner) for success/error feedback
- Confirmation dialogs: Custom Shadcn AlertDialog for critical actions
- Style: Match dashboard color scheme, smooth animations

**Login Page:**
- Centered card on gradient background (222 47% 11% to 217 33% 17%)
- Card: max-w-md, white surface, logo at top
- Form: Email + Password inputs with "Remember Me" checkbox
- Primary button: Full width, "Sign In"
- Clean, minimal design with subtle shadow

**Empty States:**
- Illustration or large icon centered
- Message: "No transactions yet" with subtitle
- CTA button: "Add Your First Transaction"

### E. Interactive Elements

**Buttons:**
- Primary: Solid background, hover darkens by 5%
- Secondary: Outline variant with hover background
- Ghost: Transparent with hover background
- Icon buttons: Square, rounded, hover background
- Loading states: Spinner with disabled appearance

**Animations:**
- Page transitions: Fade in (200ms)
- Modal entries: Scale + fade (150ms)
- Hover effects: Smooth color transitions (150ms)
- Toast slide-in: From top-right (300ms ease-out)
- Avoid excessive motion

**Tables:**
- Row hover: Background color change
- Striped rows on large datasets
- Sticky header on scroll
- Sort indicators: Arrow icons in column headers
- Action buttons: Ghost variant, right-aligned

### F. Filters & Search

**Search Bar:**
- Prominent placement: Top of transaction list
- Icon: Search (magnifying glass) left-aligned
- Placeholder: "Search transactions..."
- Clear button appears when typing

**Filters:**
- Dropdown filters: Date range, Category, Amount range
- Applied filters shown as removable badges
- "Clear all" option visible when filters active
- Filter count badge on filter button

### G. Responsive Behavior

**Breakpoints:**
- Mobile: < 768px - Stacked layouts, full-width cards, drawer navigation
- Tablet: 768px - 1024px - 2-column stats, sidebar navigation
- Desktop: > 1024px - Full 4-column layout, expanded sidebar

**Mobile Optimizations:**
- Bottom tab bar for quick actions (Add Transaction, Dashboard, Profile)
- Swipe actions on transaction rows (Edit/Delete)
- Simplified table to card view
- Larger touch targets (min-h-12)

### H. Data Visualization

**Use Case:** Transaction trends over time
- Simple line chart (Chart.js or Recharts)
- Color: Accent green for positive, destructive red for negative
- Tooltips on hover with exact amounts
- Responsive scaling

## Images

**Hero/Header Image:** None - This is a utility dashboard, not a marketing site

**Icons:** 
- Use Lucide React icon library throughout
- Dashboard stats: Financial icons (Wallet, TrendingUp, TrendingDown, Receipt)
- Categories: Custom icons for each transaction category
- Navigation: Menu, Plus, Settings, LogOut
- Size: 20px default, 32px for stat cards, 16px for inline

**Avatars:**
- User avatar in sidebar header (top-right on mobile)
- Placeholder: User initials in colored circle
- Size: 40px circle

This design creates a professional, Shopify-inspired dashboard that's optimized for transaction management with clean aesthetics and excellent usability across all devices.