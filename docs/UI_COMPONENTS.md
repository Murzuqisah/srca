# UI Components Documentation

## Design System

### Color Palette

- **Primary**: #606c38 (olive green), #283618 (dark forest)
- **Secondary**: #dda15e (warm gold), #bc6c25 (burnt orange)
- **Neutral**: #fefae0 (cream/off-white)

### Component Library

## Button Component

\`\`\`jsx
import { Button } from '../components/ui';

// Variants
<Button variant="primary">Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="ghost">Ghost Button</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>
\`\`\`

## Input Component

\`\`\`jsx
import { Input } from '../components/ui';

<Input
  label="Username"
  placeholder="Enter username"
  error="This field is required"
/>
\`\`\`

## Card Component

\`\`\`jsx
import { Card } from '../components/ui';

<Card variant="default">Default Card</Card>
<Card variant="elevated">Elevated Card</Card>
<Card variant="outlined">Outlined Card</Card>
\`\`\`

## Badge Component

\`\`\`jsx
import { Badge } from '../components/ui';

<Badge variant="default">Default</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
<Badge variant="info">Info</Badge>
\`\`\`

## Global CSS Classes

### Utility Classes

- `.btn-primary` - Primary button styling
- `.btn-secondary` - Secondary button styling
- `.input-field` - Standard input field styling
- `.card-base` - Base card styling
- `.text-muted` - Muted text color
- `.text-accent` - Accent text color

### Usage Guidelines

1. Always use the reusable components instead of custom styling
2. Follow the earth-tone color palette
3. Maintain consistent spacing and typography
4. Ensure dark mode compatibility
5. Use proper semantic HTML elements
