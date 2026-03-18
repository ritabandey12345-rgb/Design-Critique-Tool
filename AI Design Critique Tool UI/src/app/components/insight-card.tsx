import { motion } from "motion/react";
import { ReactNode } from "react";

interface InsightCardProps {
  title: string;
  content: string;
  icon: ReactNode;
  iconBgColor: string;
  iconColor: string;
}

export function InsightCard({ title, content, icon, iconBgColor, iconColor }: InsightCardProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${iconBgColor}`}>
          <div className={iconColor}>{icon}</div>
        </div>
        <h3 className="text-lg text-gray-900">{title}</h3>
      </div>
      <p className="leading-relaxed text-gray-600">{content}</p>
    </motion.div>
  );
}
