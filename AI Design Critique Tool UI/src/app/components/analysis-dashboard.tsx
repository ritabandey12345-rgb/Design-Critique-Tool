import { AnalysisResult } from "../pages/analyze-design";
import { UXScoreCard } from "./ux-score-card";
import { InsightCard } from "./insight-card";
import { SuggestionsCard } from "./suggestions-card";
import { HeatmapOverlay } from "./heatmap-overlay";
import { WalmartComplianceCard } from "./walmart-compliance-card";
import { Skeleton } from "./ui/skeleton";
import { Lightbulb, Eye, Layout, AlertCircle } from "lucide-react";

interface AnalysisDashboardProps {
  result: AnalysisResult | null;
  isAnalyzing: boolean;
  uploadedImage: string | null;
  websiteUrl: string;
  analysisType: "image" | "url";
}

export function AnalysisDashboard({ result, isAnalyzing, uploadedImage, websiteUrl, analysisType }: AnalysisDashboardProps) {
  if (!uploadedImage && !websiteUrl && !isAnalyzing) {
    return (
      <div className="flex min-h-[600px] items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white lg:col-span-1">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <Lightbulb className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="mb-2 text-lg text-gray-900">Upload a design or enter a URL to get started</h3>
          <p className="text-gray-600">
            AI analysis will appear here after you upload an image or analyze a website.
          </p>
        </div>
      </div>
    );
  }

  if (isAnalyzing) {
    return (
      <div className="flex flex-col gap-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <Skeleton className="mb-4 h-8 w-32" />
          <Skeleton className="h-32 w-32 rounded-full" />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <Skeleton className="mb-4 h-6 w-40" />
          <Skeleton className="mb-2 h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <Skeleton className="mb-4 h-6 w-40" />
          <Skeleton className="mb-2 h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      {/* UX Score */}
      <UXScoreCard score={result.uxScore} />

      {/* Walmart Brand Compliance */}
      <WalmartComplianceCard compliance={result.walmartBrandCompliance} />

      {/* Visual Hierarchy */}
      <InsightCard
        title="Visual Hierarchy"
        content={result.hierarchyFeedback}
        icon={<Eye className="h-5 w-5" />}
        iconBgColor="bg-purple-100"
        iconColor="text-purple-600"
      />

      {/* Accessibility */}
      <InsightCard
        title="Accessibility"
        content={result.accessibilityFeedback}
        icon={<AlertCircle className="h-5 w-5" />}
        iconBgColor="bg-amber-100"
        iconColor="text-amber-600"
      />

      {/* Layout Balance */}
      <InsightCard
        title="Layout Balance"
        content={result.layoutFeedback}
        icon={<Layout className="h-5 w-5" />}
        iconBgColor="bg-green-100"
        iconColor="text-green-600"
      />

      {/* AI Suggestions */}
      <SuggestionsCard suggestions={result.suggestions} />

      {/* Heatmap Overlay */}
      {(uploadedImage || (websiteUrl && analysisType === "url")) && (
        <HeatmapOverlay 
          imageUrl={uploadedImage || "https://via.placeholder.com/800x600/f3f4f6/9ca3af?text=Website+Screenshot"} 
          heatmapAreas={result.heatmapAreas} 
        />
      )}
    </div>
  );
}