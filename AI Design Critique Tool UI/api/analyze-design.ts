import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const { type, data } = req.body;
    
    // Get image data
    let imageBase64: string;
    if (type === 'image') {
      // Remove the data URL prefix if present
      imageBase64 = data.replace(/^data:image\/\w+;base64,/, '');
    } else {
      // For URL type, we expect the screenshot to already be captured
      // In a real implementation, you'd use Puppeteer here
      imageBase64 = data;
    }

    console.log('Starting analysis with Gemini AI...');

    // Initialize Gemini model (FREE tier)
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
        responseMimeType: "application/json",
      }
    });

    // Create the analysis prompt with Walmart brand guidelines
    const prompt = `You are an expert UX designer and Walmart brand compliance specialist.

OFFICIAL WALMART BRAND GUIDELINES:

## COLOR PALETTE

Primary Colors:
- Walmart Blue: #0071DC (RGB 0, 113, 220) - Primary brand color for CTAs, links, key UI elements
- Walmart Yellow/Gold: #FFC220 (RGB 255, 194, 32) - Accent color, highlights, Spark logo

Secondary Colors:
- Dark Blue: #004F9A (RGB 0, 79, 154) - Secondary actions, hover states
- Light Blue: #0091DA (RGB 0, 145, 218) - Informational messages, backgrounds

Neutral Colors:
- Dark Gray: #2E2F32 (RGB 46, 47, 50) - Primary text color, headings
- Medium Gray: #74767B (RGB 116, 118, 123) - Secondary text, descriptions
- Light Gray: #E6E6E6 (RGB 230, 230, 230) - Borders, dividers, backgrounds
- Off White: #F2F2F2 (RGB 242, 242, 242) - Page backgrounds, cards

Functional Colors:
- Success Green: #1B8A3F - Success messages, confirmations
- Warning Orange: #FF8C00 - Warning messages, alerts
- Error Red: #E02B2B - Error messages, destructive actions

## TYPOGRAPHY

Primary Font: Bogle
Font Family Stack: Bogle, 'Helvetica Neue', Helvetica, Arial, sans-serif

Font Weights:
- Regular (400): Body text, descriptions
- Medium (500): Subheadings, emphasized text
- Semi-Bold (600): Headings, buttons, navigation (PREFERRED FOR HEADINGS)
- Bold (700): Major headings, hero text (use sparingly)

Type Scale:
- Display Large: 48px desktop / 36px mobile - Hero headings
- Display: 36px desktop / 28px mobile - Page titles
- Heading 1: 28px desktop / 24px mobile - Primary headings
- Heading 2: 24px desktop / 20px mobile - Secondary headings
- Body: 16px - Standard body text
- Body Small: 14px - Secondary information, labels

## SPACING SYSTEM

- Base Unit: 8px
- Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
- Rule: All spacing should be multiples of 8px

## COMPONENTS

Buttons:
- Primary Background: #0071DC (Walmart Blue)
- Text Color: #FFFFFF (White)
- Border Radius: 8px
- Padding: 12px 24px
- Minimum Height: 48px

Cards:
- Border Radius: 12px
- Shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
- Padding: 24px

Form Inputs:
- Height: 48px
- Border Radius: 8px
- Focus Color: #0071DC

## ACCESSIBILITY REQUIREMENTS (WCAG AA)

- Normal Text Contrast: 4.5:1 minimum
- Large Text Contrast: 3:1 minimum
- Touch Targets: 44x44px minimum (48x48px recommended)

---

Analyze this ${type === 'url' ? 'website screenshot' : 'UI design'} and provide comprehensive feedback.

Return ONLY valid JSON in this EXACT format (no markdown, no code blocks, just pure JSON):

{
  "uxScore": 7.5,
  "hierarchyFeedback": "The visual hierarchy is clear with distinct heading levels. The navigation is prominent and easy to locate. Content sections are well-organized with consistent spacing between elements.",
  "accessibilityFeedback": "Color contrast ratios appear adequate for most text. Interactive elements are sufficiently sized for touch targets. Focus states should be verified for keyboard navigation, and ARIA labels may be needed for screen readers.",
  "layoutFeedback": "The layout follows a consistent grid system with proper alignment. Spacing appears to follow an 8px base unit. The design is balanced with good use of whitespace, though some sections could benefit from more breathing room.",
  "walmartBrandCompliance": {
    "score": 75,
    "compliant": true,
    "issues": [
      "Primary CTA buttons should use Walmart Blue (#0071DC) - currently using a different shade",
      "Font family should be Bogle or approved fallback - verify font stack includes proper fallbacks",
      "Button border radius should be 8px to match brand guidelines",
      "Ensure all spacing follows 8px grid system - some margins appear inconsistent",
      "Logo clear space requirements may not be met - ensure minimum spacing around brand elements"
    ]
  },
  "suggestions": [
    "Update primary button colors to Walmart Blue (#0071DC) for better brand consistency",
    "Increase font weight to 600 (semi-bold) for all headings to match brand typography standards",
    "Add 8px more padding to card components to improve visual breathing room",
    "Implement a consistent 8px spacing grid throughout the entire design",
    "Ensure all interactive elements meet 48x48px minimum touch target size",
    "Add visible focus indicators (2px solid #0071DC outline) for keyboard navigation",
    "Consider using Walmart Yellow (#FFC220) sparingly for important call-out elements",
    "Verify color contrast ratios meet WCAG AA standards (4.5:1 for normal text)"
  ],
  "heatmapAreas": [
    {
      "type": "low-contrast",
      "x": 15,
      "y": 20,
      "width": 25,
      "height": 8
    },
    {
      "type": "cluttered",
      "x": 45,
      "y": 35,
      "width": 30,
      "height": 15
    },
    {
      "type": "weak-hierarchy",
      "x": 60,
      "y": 10,
      "width": 20,
      "height": 12
    }
  ]
}

COMPLIANCE SCORING CRITERIA (0-100 points):

1. Color Usage (25 points):
   - Primary CTAs using Walmart Blue (#0071DC)? +10
   - Color palette limited to brand colors? +10
   - Proper functional color usage? +5

2. Typography (20 points):
   - Bogle font or approved fallback? +10
   - Correct font weights (600 for headings)? +7
   - Type scale matches guidelines? +3

3. Logo & Branding (15 points):
   - Walmart Spark visible and properly placed? +8
   - Adequate clear space around logo? +4
   - Logo used correctly (no distortion)? +3

4. Spacing & Layout (15 points):
   - Following 8px grid system? +8
   - Consistent margins and padding? +4
   - Proper alignment? +3

5. Components (15 points):
   - Buttons match specs (8px radius, 48px height)? +8
   - Cards styled correctly (12px radius)? +4
   - Form elements match guidelines? +3

6. Accessibility (10 points):
   - Contrast ratios meet WCAG AA (4.5:1)? +5
   - Touch targets at least 44x44px? +3
   - Visible focus indicators? +2

Analyze the design carefully and provide specific, actionable feedback with exact violations and fixes.`;

    // Prepare image for Gemini
    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: "image/png"
      }
    };

    // Generate analysis with Gemini AI
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    console.log('Gemini response received');
    
    // Parse JSON response
    let analysis;
    try {
      analysis = JSON.parse(text);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', text);
      throw new Error('AI returned invalid JSON format');
    }

    // Return analysis results
    return res.status(200).json({
      ...analysis,
      screenshot: type === 'url' ? imageBase64 : undefined,
      aiProvider: 'gemini-2.0-flash-exp'
    });

  } catch (error: any) {
    console.error('Analysis error:', error);
    
    // Handle specific error types
    if (error.message?.includes('429') || error.status === 429) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded',
        message: 'Free tier allows 15 requests per minute, 1,500 per day. Please wait a moment and try again.',
        retryAfter: 60
      });
    }
    
    if (error.message?.includes('API key') || error.message?.includes('API_KEY')) {
      return res.status(401).json({ 
        error: 'Invalid API key',
        message: 'Please check your GEMINI_API_KEY environment variable. Get one at https://aistudio.google.com/app/apikey'
      });
    }
    
    // Generic error
    return res.status(500).json({ 
      error: 'Analysis failed',
      message: error.message || 'Unknown error occurred'
    });
  }
}

// Vercel configuration
export const config = {
  maxDuration: 60, // 60 seconds timeout
};
