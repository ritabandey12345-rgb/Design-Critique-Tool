# How to Update Walmart Brand Guidelines

## Overview

The Walmart brand guidelines are stored in `/src/app/config/walmart-brand-guidelines.ts`. This file contains placeholder values that should be updated with official guidelines from the Walmart Brand Center.

## Official Sources

Visit these URLs to get the official Walmart brand guidelines:

1. **Color Palette:** https://brandcenter.walmart.com/brand/brand-identity/color
2. **Typography:** https://brandcenter.walmart.com/brand/brand-identity/typography
3. **Logo Usage:** https://brandcenter.walmart.com/brand/brand-identity/logo
4. **Spacing & Layout:** https://brandcenter.walmart.com/brand/brand-identity/grid
5. **Components:** https://brandcenter.walmart.com/brand/components

## How to Update

### Step 1: Access Walmart Brand Center

1. Navigate to https://brandcenter.walmart.com
2. You may need Walmart credentials to access
3. Browse each section and note the official values

### Step 2: Update Color Values

In `/src/app/config/walmart-brand-guidelines.ts`, locate the `colors` section:

```typescript
colors: {
  primary: [
    {
      name: "Walmart Blue",
      hex: "#0071DC",  // ← UPDATE THIS
      rgb: "rgb(0, 113, 220)",  // ← UPDATE THIS
      usage: "Primary brand color for CTAs, links, and key UI elements",
      dontUse: "Avoid using as background color for large areas"
    },
    // Add more colors from the brand center
  ],
  // Update secondary, neutral, and functional colors
}
```

**What to update:**
- Exact hex color codes
- RGB values
- Usage guidelines
- "Don't use" rules
- Add any additional brand colors

### Step 3: Update Typography

```typescript
typography: {
  primary: {
    name: "Everyday Sans",  // ← VERIFY THIS
    family: "Everyday Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif",  // ← UPDATE THIS
    usage: "All brand communications and digital interfaces"
  },
  weights: [
    {
      name: "Regular",
      value: 400,  // ← VERIFY WEIGHT VALUES
      usage: "Body text, descriptions"
    },
    // Update all weight values
  ],
  sizes: [
    {
      name: "Display Large",
      desktop: "48px / 3rem",  // ← UPDATE WITH OFFICIAL SIZES
      mobile: "36px / 2.25rem",
      usage: "Hero headings, landing pages"
    },
    // Update all type sizes
  ]
}
```

**What to update:**
- Font family name
- Font fallback stack
- Available font weights
- Desktop and mobile font sizes
- Line height values
- Usage guidelines for each size

### Step 4: Update Logo Guidelines

```typescript
logo: {
  primary: "Walmart Spark (sunburst icon)",  // ← VERIFY
  variants: [
    "Full logo (Spark + Wordmark)",  // ← ADD ALL VARIANTS
    "Spark only (icon)",
    "Wordmark only"
  ],
  clearSpace: "Minimum clear space equals the height of the Spark",  // ← UPDATE
  minimumSize: "24px height for digital, 0.25 inch for print",  // ← UPDATE
  prohibited: [
    "Do not alter colors",  // ← ADD ALL PROHIBITIONS
    // Add more rules
  ]
}
```

**What to update:**
- Official logo name
- All approved variants
- Minimum clear space rules
- Minimum size requirements
- Prohibited uses

### Step 5: Update Spacing System

```typescript
spacing: {
  baseUnit: 8,  // ← VERIFY THIS
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128],  // ← UPDATE SCALE
  usage: "All spacing should be multiples of 8px (4px for fine adjustments)"
}
```

**What to update:**
- Base unit value
- Complete spacing scale
- Usage rules

### Step 6: Update Component Specifications

```typescript
components: {
  buttons: {
    primary: {
      backgroundColor: "#0071DC",  // ← VERIFY COLOR
      textColor: "#FFFFFF",
      borderRadius: "8px",  // ← UPDATE RADIUS
      padding: "12px 24px",  // ← UPDATE PADDING
      minHeight: "48px"  // ← UPDATE HEIGHT
    },
    // Update secondary and tertiary buttons
  },
  cards: {
    borderRadius: "12px",  // ← UPDATE VALUES
    shadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
    padding: "24px"
  },
  forms: {
    inputHeight: "48px",  // ← UPDATE VALUES
    borderRadius: "8px",
    focusColor: "#0071DC"
  }
}
```

**What to update:**
- Button styles for all variants
- Card specifications
- Form element specifications
- Any additional component guidelines

### Step 7: Update Accessibility Requirements

```typescript
accessibility: {
  contrastRatios: {
    normalText: "4.5:1 minimum (WCAG AA)",  // ← VERIFY STANDARD
    largeText: "3:1 minimum (WCAG AA)",
    uiComponents: "3:1 minimum"
  },
  focusIndicators: {
    color: "#0071DC",  // ← UPDATE COLOR
    width: "2px",  // ← UPDATE WIDTH
    style: "solid outline"
  },
  touchTargets: {
    minimum: "44x44px (mobile)",  // ← VERIFY SIZES
    recommended: "48x48px or larger"
  }
}
```

**What to update:**
- Official contrast ratio requirements
- Focus indicator specifications
- Touch target minimum sizes

## Step 8: Test Changes

After updating the guidelines:

1. **Check the UI:**
   - Look at the Walmart Compliance Card in the app
   - Verify color swatches display correctly
   - Verify typography information is accurate

2. **Test Analysis:**
   - Upload a design that follows Walmart guidelines
   - Upload a design that violates guidelines
   - Verify the AI provides accurate compliance feedback

3. **Review AI Prompt:**
   - The `generateWalmartCompliancePrompt()` function automatically pulls from your updated guidelines
   - The backend will use these updated values

## Backend Integration

The updated guidelines automatically flow into the AI analysis:

1. **Frontend Display:**
   - The Walmart Compliance Card shows your updated colors, typography, and spacing
   - Users see official brand standards in the UI

2. **AI Analysis:**
   - The `generateWalmartCompliancePrompt()` function in the guidelines file creates the prompt
   - Backend implementation guide includes these guidelines in the AI prompt
   - AI analyzes designs against your exact specifications

## Quick Update Checklist

- [ ] Access Walmart Brand Center
- [ ] Update primary colors (hex + RGB)
- [ ] Update secondary colors
- [ ] Update neutral colors
- [ ] Update functional colors
- [ ] Verify font family name
- [ ] Update font weights
- [ ] Update type scale (desktop + mobile)
- [ ] Update logo variants
- [ ] Update logo clear space rules
- [ ] Update logo minimum sizes
- [ ] Update prohibited logo uses
- [ ] Verify spacing base unit
- [ ] Update spacing scale
- [ ] Update button specifications
- [ ] Update card specifications
- [ ] Update form element specs
- [ ] Update accessibility standards
- [ ] Update focus indicator specs
- [ ] Update touch target sizes
- [ ] Test in UI
- [ ] Verify AI analysis accuracy

## Manual Data Entry Example

If you can't access the Brand Center programmatically, manually copy values:

### From Brand Center Color Page:

Look for sections like:
- "Primary Palette"
- "Secondary Palette"
- "Usage Guidelines"

Copy exact values:
```
Walmart Blue
HEX: #0071DC
RGB: 0, 113, 220
CMYK: 100, 49, 0, 14
Pantone: 2935 C

Usage: Use Walmart Blue for primary CTAs, links, and...
```

### Update in Code:

```typescript
{
  name: "Walmart Blue",
  hex: "#0071DC",
  rgb: "rgb(0, 113, 220)",
  usage: "Use Walmart Blue for primary CTAs, links, and key UI elements",
  dontUse: "[Copy any restrictions from the brand center]"
}
```

## Additional Guidelines to Capture

If the Walmart Brand Center has additional sections, add them:

### Iconography
```typescript
export interface IconGuidelines {
  style: string;
  strokeWidth: string;
  sizes: string[];
  usage: string;
}
```

### Motion & Animation
```typescript
export interface MotionGuidelines {
  duration: string;
  easing: string;
  principles: string[];
}
```

### Voice & Tone
```typescript
export interface VoiceGuidelines {
  personality: string[];
  dos: string[];
  donts: string[];
}
```

## Need Help?

If you have questions about updating the guidelines:

1. **Check the Type Definitions:** The TypeScript interfaces in `walmart-brand-guidelines.ts` show exactly what data is needed
2. **View the AI Prompt:** The `generateWalmartCompliancePrompt()` function shows how data flows to the AI
3. **Test Incrementally:** Update one section at a time and test
4. **Keep Documentation:** Add comments with sources and dates

## Version Control

Add metadata to track updates:

```typescript
export const GUIDELINES_METADATA = {
  version: "2.0",
  lastUpdated: "2026-03-12",
  source: "https://brandcenter.walmart.com",
  updatedBy: "Your Name",
  notes: "Updated colors and typography from official brand center"
};
```

## Questions to Ask Brand Center

When reviewing the brand center, look for answers to:

1. **Colors:**
   - What are ALL the official brand colors?
   - Which colors can be used together?
   - Are there specific color combinations to avoid?
   - Are there separate light/dark mode palettes?

2. **Typography:**
   - What is the official web font?
   - What are approved fallback fonts?
   - Are there specific line height ratios?
   - What about letter spacing?

3. **Components:**
   - What are the exact button specifications?
   - Are there hover/active states defined?
   - What about disabled states?
   - Are there animation/transition guidelines?

4. **Accessibility:**
   - What WCAG level is required (A, AA, AAA)?
   - Are there specific color contrast requirements beyond WCAG?
   - What about keyboard navigation requirements?

## Final Notes

- **Accuracy is crucial** - AI analysis depends on these values
- **Document your sources** - Add comments with URLs
- **Update regularly** - Brand guidelines may change
- **Test thoroughly** - Verify AI gives correct compliance feedback
- **Keep backups** - Save old versions before major updates

---

**After updating, the AI will automatically use your new guidelines for analysis!**
