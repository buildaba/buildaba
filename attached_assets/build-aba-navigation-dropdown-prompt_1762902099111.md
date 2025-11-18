# REPLIT PROMPT: Build ABA Navigation Dropdown with Feature Gating

## COMPONENT OVERVIEW

Create a navigation dropdown menu that appears when hovering/clicking "Business Ideas" or "Features" in the main navigation. This dropdown shows features that are gated—users can see them but must sign up to access them.

---

## EXACT DESIGN SPECIFICATIONS

### Dropdown Container

```css
Position: Absolute (appears below nav item)
Width: 347px
Padding: 25px 8px
Background: #FFFFFF
Border-radius: 16px
Border: 1px solid rgba(0, 35, 74, 0.1)
Box-shadow:
  0px 0.6px 0.6px -1.25px rgba(0, 0, 0, 0.18),
  0px 2.29px 2.29px -2.5px rgba(0, 0, 0, 0.16),
  0px 10px 10px -3.75px rgba(0, 0, 0, 0.06)
Gap between items: 8px
```

### Section Header (e.g., "Idea Discovery")

```css
Display: flex
Justify-content: center
Padding: 8px 12px
Background: #F7FAFC (light gray)
Border-radius: 8px
Font-size: 0.875rem
Font-weight: 600
Color: #4A5568
Icon: Download icon (left side)
```

### Menu Item Structure

Each item has:

1. Icon (left) - 24x24px
2. Title + Badge (right of icon)
3. Description (below title, gray text)

```css
Item Container:
  Display: flex
  Flex-direction: row
  Align-items: center
  Gap: 16px
  Padding: 12px 8px
  Border-radius: 8px
  Cursor: pointer
  Transition: background 200ms

Item Hover State:
  Background: #F7FAFC

Icon Container:
  Width: 24px
  Height: 24px
  Display: flex
  Justify-content: center
  Align-items: center
  Color: #4A5568
```

### Title + Badge Row

```css
Display: flex
Align-items: center
Gap: 8px

Title:
  Font-size: 0.95rem
  Font-weight: 600
  Color: #1A202C

Badge:
  Padding: 2px 8px
  Border-radius: 6px
  Font-size: 0.75rem
  Font-weight: 700
  Text-transform: uppercase

Free Badge:
  Background: #C6F6D5
  Color: #22543D

Premium Badge:
  Background: #E9D5FF
  Color: #6B46C1
```

### Description Text

```css
Font-size: 0.875rem
Color: #718096
Line-height: 1.4
Margin-top: 2px
```

---

## MENU ITEMS CONTENT

### Business Ideas Dropdown:

```javascript
[
  {
    section: "Idea Discovery",
    icon: "Download",
    items: [],
  },
  {
    title: "Founder Fit Assessment",
    badge: "Free",
    description: "Find your best business model in 2 minutes",
    icon: "BarChart2",
    link: "/founder-fit", // Gated - requires signup
  },
  {
    title: "Business Model Matrix",
    badge: "Free",
    description: "Compare all 6 proven BCBA business models",
    icon: "Grid",
    link: "/business-models", // Gated - requires signup
  },
  {
    title: "ABA Niche Database",
    badge: "Premium",
    description: "Explore 50+ validated specialty focuses with research",
    icon: "Lightbulb",
    link: "/niche-database", // Requires paid membership
  },
  {
    title: "Private BCBA Community",
    badge: "Free",
    description: "Network, get your questions answered, and unlock support.",
    icon: "Users",
    link: "/community", // Requires signup
  },
];
```

### Features Dropdown:

```javascript
[
  {
    title: "Track Intelligence Dashboards",
    badge: "Free",
    description: "16 widgets per track analyzing market opportunity",
    icon: "Activity",
    link: "/tracks",
  },
  {
    title: "Track Finder Quiz",
    badge: "Free",
    description: "Get your top 3 recommended revenue tracks in 3 minutes",
    icon: "HelpCircle",
    link: "/quiz",
  },
  {
    title: "Revenue Calculators",
    badge: "Free",
    description: "Model your MRR, conversion rates, and revenue projections",
    icon: "Calculator",
    link: "/calculators", // Gated
  },
  {
    title: "Template Library",
    badge: "Premium",
    description: "100+ scripts, forms, and checklists for each track",
    icon: "FileText",
    link: "/templates", // Requires paid
  },
  {
    title: "90-Day Launch Programs",
    badge: "Premium",
    description: "Step-by-step daily action plans to launch your practice",
    icon: "Rocket",
    link: "/launch-program", // Requires paid
  },
];
```

---

## GATING BEHAVIOR

### When User Clicks a Gated Item:

**If Not Logged In:**

```
1. Show modal overlay (dark background, 50% opacity)
2. Display signup form centered on screen:
   - "Sign up to access [Feature Name]"
   - Email input
   - "Continue with Email" button
   - OR "Continue with Google" button
   - Small text: "Already have an account? Sign in"
3. After signup → Redirect to clicked feature
```

**If Logged In (Free Tier) + Item is Premium:**

```
1. Show upgrade modal:
   - "Upgrade to access [Feature Name]"
   - Feature preview/teaser
   - "Starter: $87/mo" or "Pro: $297/mo" options
   - Comparison of what's included
   - "Upgrade Now" button
2. After upgrade → Redirect to feature
```

**If Logged In + Has Access:**

```
Navigate directly to the page (no interruption)
```

---

## NAVIGATION BAR STRUCTURE

### Main Nav Items:

```javascript
[
  { label: "Business Ideas", hasDropdown: true },
  { label: "Features", hasDropdown: true },
  { label: "Pricing", link: "/pricing" },
  { label: "More", hasDropdown: true }, // Resources, Blog, About, etc.
];
```

### Nav Item Styling:

```css
Display: flex
Align-items: center
Gap: 8px
Padding: 8px 16px
Font-size: 0.95rem
Font-weight: 500
Color: #4A5568
Cursor: pointer
Border-radius: 8px

Hover State:
  Background: #F7FAFC
  Color: #1A202C

Active State (dropdown open):
  Background: #E2E8F0
  Color: #1A202C

Dropdown Icon:
  ChevronDown
  Transition: rotate 180deg when open
```

---

## INTERACTION BEHAVIOR

### Desktop:

- Hover on "Business Ideas" → Dropdown appears after 150ms
- Move mouse away → Dropdown disappears after 300ms delay
- Click on menu item → Navigate (or show gate modal)
- Smooth fade-in animation (opacity 0 → 1, 200ms)

### Mobile:

- Tap "Business Ideas" → Dropdown slides down
- Tap outside → Dropdown closes
- Tap menu item → Navigate (or show gate)

### Keyboard Navigation:

- Tab through items
- Enter to activate
- Escape to close dropdown

---

## IMPLEMENTATION IN REACT

### Component Structure:

```jsx
<Navigation>
  <NavItem label="Business Ideas" dropdown={<BusinessIdeasDropdown />} />
  <NavItem label="Features" dropdown={<FeaturesDropdown />} />
  <NavItem label="Pricing" link="/pricing" />
  <NavItem label="More" dropdown={<MoreDropdown />} />
  <NavButton variant="primary">Membership</NavButton>
</Navigation>

<Dropdown>
  {section && <DropdownSection>{section}</DropdownSection>}
  {items.map(item => (
    <DropdownItem
      icon={item.icon}
      title={item.title}
      badge={item.badge}
      description={item.description}
      onClick={() => handleClick(item)}
      isGated={item.isGated}
      requiresPaid={item.requiresPaid}
    />
  ))}
</Dropdown>
```

### Gating Logic:

```javascript
const handleItemClick = (item) => {
  // Check if user is authenticated
  if (!user && item.requiresAuth) {
    showSignupModal(item.title);
    return;
  }

  // Check if user has paid subscription
  if (user && item.requiresPaid && user.tier === "free") {
    showUpgradeModal(item.title);
    return;
  }

  // User has access - navigate
  router.push(item.link);
};
```

---

## ANIMATIONS

### Dropdown Entrance:

```css
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

animation: slideDown 200ms ease-out;
```

### Item Hover:

```css
transition: background 150ms ease;
```

### Badge Pulse (Premium items):

```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

Premium badge: animation pulse 2s infinite
```

---

## RESPONSIVE BREAKPOINTS

### Desktop (1024px+):

- Dropdown appears below nav item
- Width: 347px
- Horizontal layout

### Tablet (768px - 1023px):

- Dropdown appears below nav item
- Width: 100% of viewport - 32px padding
- Slightly increased padding

### Mobile (<768px):

- Hamburger menu replaces nav items
- Full-screen overlay when open
- Dropdown slides from right
- Takes full width
- Items slightly larger for touch

---

## WHAT TO TELL REPLIT

**Copy this exact prompt:**

````
Create a navigation dropdown menu system for Build ABA with these requirements:

1. MAIN NAVIGATION BAR:
   - Logo (left): "Build ABA" text + icon
   - Nav items: "Business Ideas" (dropdown), "Features" (dropdown), "Pricing", "More" (dropdown)
   - CTA button (right): "Membership" - black background, white text, rounded

2. DROPDOWN MENU DESIGN:
   - Container: 347px wide, white background, 16px border-radius
   - Shadow: Multi-layer soft shadow (see CSS below)
   - Border: 1px solid rgba(0, 35, 74, 0.1)
   - Padding: 25px vertical, 8px horizontal
   - Gap between items: 8px

3. MENU ITEMS:
   Each item has:
   - Icon (24x24, left side)
   - Title (bold, dark text) + Badge (Free/Premium)
   - Description (smaller, gray text)
   - Hover: light gray background (#F7FAFC)
   - Cursor: pointer

4. BADGES:
   - Free badge: Green (#C6F6D5 bg, #22543D text)
   - Premium badge: Purple (#E9D5FF bg, #6B46C1 text)
   - Rounded, uppercase, small font

5. GATING LOGIC:
   - Items marked "Free" require user signup (show signup modal)
   - Items marked "Premium" require paid membership (show upgrade modal)
   - If user has access, navigate directly
   - Store which item was clicked to redirect after signup/upgrade

6. DROPDOWN BEHAVIOR:
   - Desktop: Hover to open (150ms delay), mouse away to close (300ms delay)
   - Mobile: Tap to toggle, tap outside to close
   - Smooth fade-in animation (200ms)
   - ChevronDown icon rotates 180° when open

7. USE THIS EXACT CSS FOR DROPDOWN CONTAINER:
```css
box-shadow:
  0px 0.6px 0.6px -1.25px rgba(0, 0, 0, 0.18),
  0px 2.29px 2.29px -2.5px rgba(0, 0, 0, 0.16),
  0px 10px 10px -3.75px rgba(0, 0, 0, 0.06);
border: 1px solid rgba(0, 35, 74, 0.1);
border-radius: 16px;
background: #ffffff;
padding: 25px 8px;
gap: 8px;
````

8. MENU CONTENT:
   "Business Ideas" dropdown:

   - Section header: "Idea Discovery" (centered, gray)
   - Founder Fit Assessment (Free) - BarChart2 icon
   - Business Model Matrix (Free) - Grid icon
   - ABA Niche Database (Premium) - Lightbulb icon
   - Private BCBA Community (Free) - Users icon

   "Features" dropdown:

   - Track Intelligence Dashboards (Free)
   - Track Finder Quiz (Free)
   - Revenue Calculators (Free)
   - Template Library (Premium)
   - 90-Day Launch Programs (Premium)

9. MODAL COMPONENTS NEEDED:
   - Signup modal (email + Google OAuth)
   - Upgrade modal (tier comparison, Stripe checkout)

Build this using React components with Tailwind CSS. Use Lucide React for icons. Implement proper state management for dropdown open/close and user authentication checks.

```

---

## ADDITIONAL CONTEXT FOR REPLIT

**If Replit asks for clarification:**

- **"How should mobile nav work?"** → Full-screen overlay, hamburger menu, slides from right
- **"What icons to use?"** → Lucide React library (BarChart2, Grid, Lightbulb, Users, FileText, Calculator, Activity, HelpCircle, Rocket)
- **"How to handle authentication?"** → Use Replit Auth, check user object for tier (free/starter/pro)
- **"Where do modals appear?"** → Centered on screen with dark overlay backdrop
- **"What happens after signup/upgrade?"** → Redirect to the originally clicked feature page

---

## VISUAL REFERENCE

Your screenshots show:
1. **Left image**: The dropdown open with section header and menu items with badges
2. **Right image**: The isolated dropdown component showing structure

Both show the same design - clean, spacious, with clear hierarchy and visual badges for free vs premium features.

The key insight: Users can *see* all features in the nav, creating desire and awareness, but hitting the gate (signup/upgrade) creates conversion moments.
```
