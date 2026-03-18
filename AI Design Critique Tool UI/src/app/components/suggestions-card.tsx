import { motion } from "motion/react";
import { Lightbulb, Check } from "lucide-react";

interface SuggestionsCardProps {
  suggestions: string[];
}

export function SuggestionsCard({ suggestions }: SuggestionsCardProps) {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
          <Lightbulb className="h-5 w-5 text-blue-600" />
        </div>
        <h3 className="text-lg text-gray-900">AI Suggestions</h3>
      </div>

      <ul className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <motion.li
            key={index}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex gap-3"
          >
            <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100">
              <Check className="h-3 w-3 text-blue-600" />
            </div>
            <span className="leading-relaxed text-gray-700">{suggestion}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
