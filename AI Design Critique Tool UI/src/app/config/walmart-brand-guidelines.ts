/**
 * Walmart Brand Guidelines
 * Source: https://brandcenter.walmart.com
 * Last Updated: March 2026
 * 
 * INSTRUCTIONS: Update these guidelines with official values from:
 * - https://brandcenter.walmart.com/brand/brand-identity/color
 * - https://brandcenter.walmart.com/brand/brand-identity/typography
 * - https://brandcenter.walmart.com/brand/brand-identity/logo
 */

export interface WalmartBrandGuidelines {
  colors: {
    primary: ColorDefinition[];
    secondary: ColorDefinition[];
    neutral: ColorDefinition[];
    functional: ColorDefinition[];
  };
  typography: {
    primary: TypographyDefinition;
    fallbacks: string[];
    weights: FontWeight[];
    sizes: FontSize[];
  };
  logo: LogoGuidelines;
  spacing: SpacingGuidelines;
  components: ComponentGuidelines;
  accessibility: AccessibilityGuidelines;
}

interface ColorDefinition {
  name: string;
  hex: string;
  rgb: string;
  usage: string;
  dontUse?: string;
}

interface TypographyDefinition {
  name: string;
  family: string;
  usage: string;
}

interface FontWeight {
  name: string;
  value: number;
  usage: string;
}

interface FontSize {
  name: string;
  desktop: string;
  mobile: string;
  usage: string;
}

interface LogoGuidelines {
  primary: string;
  variants: string[];
  clearSpace: string;
  minimumSize: string;
  prohibited: string[];
}

interface SpacingGuidelines {
  baseUnit: number;
  scale: number[];
  usage: string;
}

interface ComponentGuidelines {
  buttons: ButtonGuidelines;
  cards: CardGuidelines;
  forms: FormGuidelines;
}

interface ButtonGuidelines {
  primary: StyleDefinition;
  secondary: StyleDefinition;
  tertiary: StyleDefinition;
}

interface CardGuidelines {
  borderRadius: string;
  shadow: string;
  padding: string;
}

interface FormGuidelines {
  inputHeight: string;
  borderRadius: string;
  focusColor: string;
}

interface StyleDefinition {
  backgroundColor: string;
  textColor: string;
  borderRadius: string;
  padding: string;
  minHeight: string;
}

interface AccessibilityGuidelines {
  contrastRatios: {
    normalText: string;
    largeText: string;
    uiComponents: string;
  };
  focusIndicators: {
    color: string;
    width: string;
    style: string;
  };
  touchTargets: {
    minimum: string;
    recommended: string;
  };
}

/**
 * Official Walmart Brand Guidelines
 * 
 * TODO: Update these values with official guidelines from brandcenter.walmart.com
 * Current values are placeholders based on publicly available information
 */
export const WALMART_BRAND_GUIDELINES: WalmartBrandGuidelines = {
  colors: {
    primary: [
      {
        name: "Walmart Blue",
        hex: "#0071DC",
        rgb: "rgb(0, 113, 220)",
        usage: "Primary brand color for CTAs, links, and key UI elements",
        dontUse: "Avoid using as background color for large areas"
      },
      {
        name: "Walmart Yellow/Gold",
        hex: "#FFC220",
        rgb: "rgb(255, 194, 32)",
        usage: "Accent color, highlights, and Spark logo",
        dontUse: "Avoid using for text due to accessibility concerns"
      }
    ],
    secondary: [
      {
        name: "Dark Blue",
        hex: "#004F9A",
        rgb: "rgb(0, 79, 154)",
        usage: "Secondary actions, hover states",
      },
      {
        name: "Light Blue",
        hex: "#0091DA",
        rgb: "rgb(0, 145, 218)",
        usage: "Informational messages, backgrounds",
      }
    ],
    neutral: [
      {
        name: "Dark Gray",
        hex: "#2E2F32",
        rgb: "rgb(46, 47, 50)",
        usage: "Primary text color, headings",
      },
      {
        name: "Medium Gray",
        hex: "#74767B",
        rgb: "rgb(116, 118, 123)",
        usage: "Secondary text, descriptions",
      },
      {
        name: "Light Gray",
        hex: "#E6E6E6",
        rgb: "rgb(230, 230, 230)",
        usage: "Borders, dividers, backgrounds",
      },
      {
        name: "Off White",
        hex: "#F2F2F2",
        rgb: "rgb(242, 242, 242)",
        usage: "Page backgrounds, cards",
      }
    ],
    functional: [
      {
        name: "Success Green",
        hex: "#1B8A3F",
        rgb: "rgb(27, 138, 63)",
        usage: "Success messages, confirmations",
      },
      {
        name: "Warning Orange",
        hex: "#FF8C00",
        rgb: "rgb(255, 140, 0)",
        usage: "Warning messages, alerts",
      },
      {
        name: "Error Red",
        hex: "#E02B2B",
        rgb: "rgb(224, 43, 43)",
        usage: "Error messages, destructive actions",
      }
    ]
  },
  
  typography: {
    primary: {
      name: "Bogle",
      family: "Bogle, 'Helvetica Neue', Helvetica, Arial, sans-serif",
      usage: "All brand communications and digital interfaces"
    },
    fallbacks: [
      "Helvetica Neue",
      "Helvetica",
      "Arial",
      "sans-serif"
    ],
    weights: [
      {
        name: "Regular",
        value: 400,
        usage: "Body text, descriptions"
      },
      {
        name: "Medium",
        value: 500,
        usage: "Subheadings, emphasized text"
      },
      {
        name: "Semi-Bold",
        value: 600,
        usage: "Headings, buttons, navigation"
      },
      {
        name: "Bold",
        value: 700,
        usage: "Major headings, hero text (use sparingly)"
      }
    ],
    sizes: [
      {
        name: "Display Large",
        desktop: "48px / 3rem",
        mobile: "36px / 2.25rem",
        usage: "Hero headings, landing pages"
      },
      {
        name: "Display",
        desktop: "36px / 2.25rem",
        mobile: "28px / 1.75rem",
        usage: "Page titles, section headings"
      },
      {
        name: "Heading 1",
        desktop: "28px / 1.75rem",
        mobile: "24px / 1.5rem",
        usage: "Primary content headings"
      },
      {
        name: "Heading 2",
        desktop: "24px / 1.5rem",
        mobile: "20px / 1.25rem",
        usage: "Secondary headings"
      },
      {
        name: "Heading 3",
        desktop: "20px / 1.25rem",
        mobile: "18px / 1.125rem",
        usage: "Tertiary headings"
      },
      {
        name: "Body Large",
        desktop: "18px / 1.125rem",
        mobile: "16px / 1rem",
        usage: "Lead paragraphs, important text"
      },
      {
        name: "Body",
        desktop: "16px / 1rem",
        mobile: "16px / 1rem",
        usage: "Standard body text"
      },
      {
        name: "Body Small",
        desktop: "14px / 0.875rem",
        mobile: "14px / 0.875rem",
        usage: "Secondary information, labels"
      },
      {
        name: "Caption",
        desktop: "12px / 0.75rem",
        mobile: "12px / 0.75rem",
        usage: "Captions, helper text"
      }
    ]
  },

  logo: {
    primary: "Walmart Spark (sunburst icon)",
    variants: [
      "Full logo (Spark + Wordmark)",
      "Spark only (icon)",
      "Wordmark only"
    ],
    clearSpace: "Minimum clear space equals the height of the Spark",
    minimumSize: "24px height for digital, 0.25 inch for print",
    prohibited: [
      "Do not alter colors",
      "Do not rotate or skew",
      "Do not add effects (shadows, gradients)",
      "Do not place on busy backgrounds",
      "Do not use old logo versions"
    ]
  },

  spacing: {
    baseUnit: 8,
    scale: [4, 8, 12, 16, 24, 32, 48, 64, 96, 128],
    usage: "All spacing should be multiples of 8px (4px for fine adjustments)"
  },

  components: {
    buttons: {
      primary: {
        backgroundColor: "#0071DC",
        textColor: "#FFFFFF",
        borderRadius: "8px",
        padding: "12px 24px",
        minHeight: "48px"
      },
      secondary: {
        backgroundColor: "transparent",
        textColor: "#0071DC",
        borderRadius: "8px",
        padding: "12px 24px",
        minHeight: "48px"
      },
      tertiary: {
        backgroundColor: "transparent",
        textColor: "#2E2F32",
        borderRadius: "8px",
        padding: "12px 24px",
        minHeight: "48px"
      }
    },
    cards: {
      borderRadius: "12px",
      shadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
      padding: "24px"
    },
    forms: {
      inputHeight: "48px",
      borderRadius: "8px",
      focusColor: "#0071DC"
    }
  },

  accessibility: {
    contrastRatios: {
      normalText: "4.5:1 minimum (WCAG AA)",
      largeText: "3:1 minimum (WCAG AA)",
      uiComponents: "3:1 minimum"
    },
    focusIndicators: {
      color: "#0071DC",
      width: "2px",
      style: "solid outline"
    },
    touchTargets: {
      minimum: "44x44px (mobile)",
      recommended: "48x48px or larger"
    }
  }
};

/**
 * Generate AI prompt with official Walmart brand guidelines
 */
export function generateWalmartCompliancePrompt(): string {
  const guidelines = WALMART_BRAND_GUIDELINES;
  
  return `
You are a Walmart brand compliance specialist. Analyze this design against the official Walmart Brand Guidelines:

## COLOR PALETTE

### Primary Colors:
${guidelines.colors.primary.map(c => `- ${c.name}: ${c.hex} - ${c.usage}`).join('\n')}

### Secondary Colors:
${guidelines.colors.secondary.map(c => `- ${c.name}: ${c.hex} - ${c.usage}`).join('\n')}

### Neutral Colors:
${guidelines.colors.neutral.map(c => `- ${c.name}: ${c.hex} - ${c.usage}`).join('\n')}

### Functional Colors:
${guidelines.colors.functional.map(c => `- ${c.name}: ${c.hex} - ${c.usage}`).join('\n')}

## TYPOGRAPHY

**Primary Font:** ${guidelines.typography.primary.name}
**Font Family:** ${guidelines.typography.primary.family}

**Font Weights:**
${guidelines.typography.weights.map(w => `- ${w.name} (${w.value}): ${w.usage}`).join('\n')}

**Type Scale:**
${guidelines.typography.sizes.map(s => `- ${s.name}: ${s.desktop} desktop / ${s.mobile} mobile`).join('\n')}

## LOGO REQUIREMENTS

- Primary Logo: ${guidelines.logo.primary}
- Clear Space: ${guidelines.logo.clearSpace}
- Minimum Size: ${guidelines.logo.minimumSize}
- Prohibited: ${guidelines.logo.prohibited.join(', ')}

## SPACING SYSTEM

- Base Unit: ${guidelines.spacing.baseUnit}px
- Scale: ${guidelines.spacing.scale.join('px, ')}px
- Rule: ${guidelines.spacing.usage}

## COMPONENTS

### Buttons:
- Primary: Background ${guidelines.components.buttons.primary.backgroundColor}, Text ${guidelines.components.buttons.primary.textColor}
- Border Radius: ${guidelines.components.buttons.primary.borderRadius}
- Min Height: ${guidelines.components.buttons.primary.minHeight}
- Padding: ${guidelines.components.buttons.primary.padding}

### Cards:
- Border Radius: ${guidelines.components.cards.borderRadius}
- Shadow: ${guidelines.components.cards.shadow}
- Padding: ${guidelines.components.cards.padding}

### Forms:
- Input Height: ${guidelines.components.forms.inputHeight}
- Border Radius: ${guidelines.components.forms.borderRadius}
- Focus Color: ${guidelines.components.forms.focusColor}

## ACCESSIBILITY REQUIREMENTS

### Contrast Ratios:
- Normal Text: ${guidelines.accessibility.contrastRatios.normalText}
- Large Text: ${guidelines.accessibility.contrastRatios.largeText}
- UI Components: ${guidelines.accessibility.contrastRatios.uiComponents}

### Focus Indicators:
- Color: ${guidelines.accessibility.focusIndicators.color}
- Width: ${guidelines.accessibility.focusIndicators.width}
- Style: ${guidelines.accessibility.focusIndicators.style}

### Touch Targets:
- Minimum: ${guidelines.accessibility.touchTargets.minimum}
- Recommended: ${guidelines.accessibility.touchTargets.recommended}

## COMPLIANCE CHECKING

Check the design for:
1. **Color Usage:** Are Walmart brand colors used correctly?
2. **Typography:** Is Bogle font (or approved fallback) used with correct weights?
3. **Logo Presence:** Is the Walmart Spark visible and properly used?
4. **Spacing:** Does the layout follow the 8px grid system?
5. **Buttons:** Do CTAs use Walmart Blue (#0071DC) with correct styling?
6. **Accessibility:** Does the design meet WCAG AA standards?
7. **Components:** Do UI elements match Walmart design system specifications?

Provide a compliance score (0-100) and list specific violations with actionable fixes.
`;
}

/**
 * Helper function to check if a color matches Walmart brand colors
 */
export function isWalmartBrandColor(hex: string): {
  isMatch: boolean;
  colorName?: string;
  category?: string;
} {
  const allColors = [
    ...WALMART_BRAND_GUIDELINES.colors.primary,
    ...WALMART_BRAND_GUIDELINES.colors.secondary,
    ...WALMART_BRAND_GUIDELINES.colors.neutral,
    ...WALMART_BRAND_GUIDELINES.colors.functional
  ];

  const normalizedHex = hex.toUpperCase().replace('#', '');
  
  for (const color of allColors) {
    const brandHex = color.hex.toUpperCase().replace('#', '');
    if (normalizedHex === brandHex) {
      return {
        isMatch: true,
        colorName: color.name,
        category: color.usage
      };
    }
  }

  return { isMatch: false };
}

/**
 * Export individual guidelines for easy access
 */
export const WALMART_COLORS = WALMART_BRAND_GUIDELINES.colors;
export const WALMART_TYPOGRAPHY = WALMART_BRAND_GUIDELINES.typography;
export const WALMART_LOGO = WALMART_BRAND_GUIDELINES.logo;
export const WALMART_SPACING = WALMART_BRAND_GUIDELINES.spacing;
export const WALMART_COMPONENTS = WALMART_BRAND_GUIDELINES.components;
export const WALMART_ACCESSIBILITY = WALMART_BRAND_GUIDELINES.accessibility;
