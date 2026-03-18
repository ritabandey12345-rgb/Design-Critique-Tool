import { motion } from "motion/react";
import { ShieldCheck, ShieldAlert, AlertTriangle, ExternalLink } from "lucide-react";
import { Progress } from "./ui/progress";
import { WALMART_COLORS, WALMART_TYPOGRAPHY, WALMART_SPACING } from "../config/walmart-brand-guidelines";

interface WalmartComplianceCardProps {
  compliance: {
    score: number;
    compliant: boolean;
    issues: string[];
  };
}

export function WalmartComplianceCard({ compliance }: WalmartComplianceCardProps) {
  const getComplianceColor = (score: number) => {
    if (score >= 80) return { bg: "bg-green-100", text: "text-green-600", progress: "#10b981" };
    if (score >= 60) return { bg: "bg-amber-100", text: "text-amber-600", progress: "#f59e0b" };
    return { bg: "bg-red-100", text: "text-red-600", progress: "#ef4444" };
  };

  const colors = getComplianceColor(compliance.score);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colors.bg}`}>
          {compliance.compliant ? (
            <ShieldCheck className={`h-5 w-5 ${colors.text}`} />
          ) : (
            <ShieldAlert className={`h-5 w-5 ${colors.text}`} />
          )}
        </div>
        <div className="flex-1">
          <h3 className="text-lg text-gray-900">Walmart Brand Compliance</h3>
        </div>
        <div className={`rounded-full px-3 py-1 text-sm ${colors.bg} ${colors.text}`}>
          {compliance.score}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-gray-600">Compliance Score</span>
          <span className={colors.text}>{compliance.score}%</span>
        </div>
        <Progress 
          value={compliance.score} 
          className="h-2"
          style={{ 
            backgroundColor: '#f3f4f6',
          }}
        />
      </div>

      {/* Status Badge */}
      <div className="mb-6">
        {compliance.compliant ? (
          <div className="flex items-center gap-2 rounded-lg bg-green-50 p-3">
            <ShieldCheck className="h-5 w-5 text-green-600" />
            <span className="text-sm text-green-700">
              Meets Walmart brand guidelines with minor improvements needed
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3">
            <ShieldAlert className="h-5 w-5 text-red-600" />
            <span className="text-sm text-red-700">
              Does not meet Walmart brand guidelines - review issues below
            </span>
          </div>
        )}
      </div>

      {/* Issues List */}
      {compliance.issues.length > 0 && (
        <div className="mb-6">
          <h4 className="mb-3 flex items-center gap-2 text-sm text-gray-700">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            Brand Compliance Issues
          </h4>
          <ul className="space-y-2">
            {compliance.issues.map((issue, index) => (
              <motion.li
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex gap-2 text-sm text-gray-600"
              >
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-amber-500"></span>
                <span>{issue}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      )}

      {/* Official Brand Guidelines Reference */}
      <div className="space-y-4 rounded-lg bg-blue-50 p-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium text-blue-900">Official Walmart Brand Standards</h4>
          <a 
            href="https://brandcenter.walmart.com/brand/brand-identity/color"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
          >
            View Guide
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
        
        {/* Colors */}
        <div>
          <p className="mb-2 text-xs font-medium text-blue-800">Primary Colors</p>
          <div className="space-y-1.5">
            {WALMART_COLORS.primary.map((color, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs text-blue-700">
                <div className="flex items-center gap-2">
                  <div 
                    className="h-4 w-4 rounded border border-blue-200" 
                    style={{ backgroundColor: color.hex }}
                  />
                  <span>{color.name}</span>
                </div>
                <span className="font-mono">{color.hex}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="border-t border-blue-200 pt-3">
          <p className="mb-1.5 text-xs font-medium text-blue-800">Typography</p>
          <div className="space-y-1 text-xs text-blue-700">
            <div className="flex justify-between">
              <span>Primary Font:</span>
              <span className="font-medium">{WALMART_TYPOGRAPHY.primary.name}</span>
            </div>
            <div className="flex justify-between">
              <span>Fallback:</span>
              <span>Helvetica, Arial, sans-serif</span>
            </div>
          </div>
        </div>

        {/* Spacing */}
        <div className="border-t border-blue-200 pt-3">
          <p className="mb-1.5 text-xs font-medium text-blue-800">Layout</p>
          <div className="space-y-1 text-xs text-blue-700">
            <div className="flex justify-between">
              <span>Spacing Grid:</span>
              <span className="font-mono">{WALMART_SPACING.baseUnit}px base unit</span>
            </div>
            <div className="flex justify-between">
              <span>Button Radius:</span>
              <span className="font-mono">8px</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}