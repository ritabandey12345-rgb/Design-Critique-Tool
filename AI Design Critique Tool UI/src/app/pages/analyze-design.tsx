import { useState } from "react";
import { UploadPanel } from "../components/upload-panel";
import { AnalysisDashboard } from "../components/analysis-dashboard";
import { getApiUrl, API_ENDPOINTS } from "../config/api";

export interface AnalysisResult {
  uxScore: number;
  hierarchyFeedback: string;
  accessibilityFeedback: string;
  layoutFeedback: string;
  walmartBrandCompliance: {
    score: number;
    issues: string[];
    compliant: boolean;
  };
  suggestions: string[];
  heatmapAreas: Array<{
    type: "low-contrast" | "cluttered" | "weak-hierarchy";
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
}

export function AnalyzeDesignPage() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [websiteUrl, setWebsiteUrl] = useState<string>("");
  const [analysisType, setAnalysisType] = useState<"image" | "url">("image");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const uploadDesign = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string;
      setUploadedImage(imageUrl);
      setAnalysisType("image");
      analyzeDesign(imageUrl, "image");
    };
    reader.readAsDataURL(file);
  };

  const analyzeWebsite = (url: string) => {
    setWebsiteUrl(url);
    setAnalysisType("url");
    analyzeDesign(url, "url");
  };

  const analyzeDesign = async (input: string, type: "image" | "url") => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    try {
      // Real API call - replace the mock when backend is deployed
      const USE_MOCK = true; // Set to false when backend is ready
      
      if (USE_MOCK) {
        // Mock implementation for demo purposes
        await new Promise((resolve) => setTimeout(resolve, 3000));

        const mockResult: AnalysisResult = {
          uxScore: type === "url" ? 8.2 : 7.8,
          hierarchyFeedback:
            type === "url"
              ? "The visual hierarchy follows modern web standards with clear heading structures. Navigation is prominent and easy to locate. Content sections are well-defined with appropriate visual weight distribution."
              : "The visual hierarchy is generally well-established with clear heading sizes and proper use of whitespace. However, the call-to-action buttons could benefit from more visual prominence to guide user attention more effectively.",
          accessibilityFeedback:
            type === "url"
              ? "Website demonstrates good accessibility practices with semantic HTML and ARIA labels. Color contrast meets WCAG AA standards. Keyboard navigation is functional across all interactive elements."
              : "Color contrast ratios meet WCAG AA standards for most text elements. Consider increasing contrast for secondary text. Ensure all interactive elements have visible focus states for keyboard navigation.",
          layoutFeedback:
            type === "url"
              ? "Responsive layout adapts well across breakpoints. Grid system maintains consistency. Mobile experience is optimized with appropriate touch targets and spacing."
              : "Layout demonstrates good use of grid systems and alignment. Spacing is consistent throughout the design. Consider adding more breathing room around dense content areas to improve scanability.",
          walmartBrandCompliance: {
            score: type === "url" ? 75 : 68,
            compliant: type === "url" ? true : false,
            issues: type === "url"
              ? [
                  "Primary CTA buttons should use Walmart Blue (#0071DC) for consistency",
                  "Font weight for headings should be 600 (semi-bold) per brand guidelines",
                  "Consider using Walmart's approved icon set for better brand alignment",
                ]
              : [
                  "Missing Walmart Spark logo or approved brand identifier",
                  "Color palette doesn't align with Walmart brand colors (#0071DC, #FFC220, #004F9A)",
                  "Typography doesn't match Walmart's approved font family (Bogle)",
                  "Button styles don't follow Walmart's design system specifications",
                  "Spacing and grid system differs from Walmart's 8px base unit",
                ],
          },
          suggestions: type === "url"
            ? [
                "Implement Walmart Blue (#0071DC) for all primary action buttons",
                "Use Walmart's Bogle font family or approved web-safe alternative",
                "Apply consistent 8px spacing grid throughout the interface",
                "Add Walmart Spark icon to header for immediate brand recognition",
                "Ensure all interactive elements have 4.5:1 minimum contrast ratio",
                "Implement proper focus states with 2px solid blue outline",
              ]
            : [
                "Increase the size and visual weight of primary call-to-action buttons",
                "Add more color contrast to secondary text elements (aim for 4.5:1 ratio)",
                "Implement visible focus indicators for all interactive elements",
                "Consider reducing the number of font weights for better typographic consistency",
                "Add more whitespace between content sections to improve readability",
                "Ensure touch targets are at least 44x44 pixels for mobile interfaces",
              ],
          heatmapAreas: type === "url"
            ? [
                { type: "low-contrast", x: 15, y: 10, width: 25, height: 6 },
                { type: "weak-hierarchy", x: 45, y: 35, width: 40, height: 15 },
              ]
            : [
                { type: "low-contrast", x: 20, y: 15, width: 30, height: 8 },
                { type: "cluttered", x: 60, y: 40, width: 35, height: 25 },
                { type: "weak-hierarchy", x: 15, y: 70, width: 40, height: 12 },
              ],
        };

        setAnalysisResult(mockResult);
      } else {
        // Real API implementation
        const apiUrl = getApiUrl();
        const endpoint = `${apiUrl}${API_ENDPOINTS.analyzeDesign}`;
        
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            type,
            data: input,
            options: {
              checkWalmartCompliance: true,
              analyzeAccessibility: true,
              generateHeatmap: true
            }
          })
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const result = await response.json();
        
        // If URL analysis and screenshot was returned, use it
        if (type === 'url' && result.screenshot) {
          setUploadedImage(`data:image/png;base64,${result.screenshot}`);
        }
        
        setAnalysisResult(result);
      }
    } catch (error) {
      console.error('Analysis error:', error);
      // You could show a toast notification here
      alert('Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const displayResults = () => {
    return analysisResult;
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 py-8">
      <div className="mx-auto max-w-[1600px] px-8">
        <div className="mb-8">
          <h1 className="mb-3 text-3xl tracking-tight text-gray-900">
            Analyze Your Design
          </h1>
          <p className="text-gray-600">
            Upload a UI screenshot or enter a website URL to receive AI-powered UX analysis, Walmart brand compliance check, and improvement suggestions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Left Column - Upload Panel */}
          <UploadPanel
            onUpload={uploadDesign}
            onAnalyzeUrl={analyzeWebsite}
            uploadedImage={uploadedImage}
            websiteUrl={websiteUrl}
            isAnalyzing={isAnalyzing}
          />

          {/* Right Column - Analysis Dashboard */}
          <AnalysisDashboard
            result={displayResults()}
            isAnalyzing={isAnalyzing}
            uploadedImage={uploadedImage}
            websiteUrl={websiteUrl}
            analysisType={analysisType}
          />
        </div>
      </div>
    </div>
  );
}