import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, AlertTriangle, Grid, TrendingDown } from "lucide-react";
import { Button } from "./ui/button";

interface HeatmapArea {
  type: "low-contrast" | "cluttered" | "weak-hierarchy";
  x: number; // percentage
  y: number; // percentage
  width: number; // percentage
  height: number; // percentage
}

interface HeatmapOverlayProps {
  imageUrl: string;
  heatmapAreas: HeatmapArea[];
}

export function HeatmapOverlay({ imageUrl, heatmapAreas }: HeatmapOverlayProps) {
  const [showHeatmap, setShowHeatmap] = useState(true);

  const getAreaConfig = (type: HeatmapArea["type"]) => {
    switch (type) {
      case "low-contrast":
        return {
          color: "rgba(239, 68, 68, 0.3)", // red
          borderColor: "rgba(239, 68, 68, 0.8)",
          icon: <AlertTriangle className="h-4 w-4" />,
          label: "Low Contrast",
        };
      case "cluttered":
        return {
          color: "rgba(245, 158, 11, 0.3)", // amber
          borderColor: "rgba(245, 158, 11, 0.8)",
          icon: <Grid className="h-4 w-4" />,
          label: "Cluttered Area",
        };
      case "weak-hierarchy":
        return {
          color: "rgba(59, 130, 246, 0.3)", // blue
          borderColor: "rgba(59, 130, 246, 0.8)",
          icon: <TrendingDown className="h-4 w-4" />,
          label: "Weak Hierarchy",
        };
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg text-gray-900">UX Issue Heatmap</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowHeatmap(!showHeatmap)}
          className="gap-2"
        >
          {showHeatmap ? (
            <>
              <EyeOff className="h-4 w-4" />
              Hide Overlay
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" />
              Show Overlay
            </>
          )}
        </Button>
      </div>

      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
        <img src={imageUrl} alt="Design with heatmap" className="h-auto w-full" />

        {/* Heatmap Overlays */}
        <AnimatePresence>
          {showHeatmap &&
            heatmapAreas.map((area, index) => {
              const config = getAreaConfig(area.type);
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  className="absolute"
                  style={{
                    left: `${area.x}%`,
                    top: `${area.y}%`,
                    width: `${area.width}%`,
                    height: `${area.height}%`,
                    backgroundColor: config.color,
                    border: `2px solid ${config.borderColor}`,
                    borderRadius: "8px",
                  }}
                >
                  <div
                    className="absolute -top-8 left-0 flex items-center gap-1 rounded-md px-2 py-1 text-xs text-white shadow-lg"
                    style={{ backgroundColor: config.borderColor }}
                  >
                    {config.icon}
                    <span>{config.label}</span>
                  </div>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-red-500 bg-red-500/30"></div>
          <span className="text-sm text-gray-600">Low Contrast</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-amber-500 bg-amber-500/30"></div>
          <span className="text-sm text-gray-600">Cluttered Areas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border-2 border-blue-500 bg-blue-500/30"></div>
          <span className="text-sm text-gray-600">Weak Hierarchy</span>
        </div>
      </div>
    </motion.div>
  );
}
