import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { motion } from "motion/react";

interface UXScoreCardProps {
  score: number;
}

export function UXScoreCard({ score }: UXScoreCardProps) {
  const percentage = (score / 10) * 100;
  const data = [
    { value: percentage },
    { value: 100 - percentage },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 8) return "#10b981"; // green
    if (score >= 6) return "#3b82f6"; // blue
    if (score >= 4) return "#f59e0b"; // amber
    return "#ef4444"; // red
  };

  const getScoreLabel = (score: number) => {
    if (score >= 8) return "Excellent";
    if (score >= 6) return "Good";
    if (score >= 4) return "Fair";
    return "Needs Improvement";
  };

  const scoreColor = getScoreColor(score);
  const scoreLabel = getScoreLabel(score);

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
      <h2 className="mb-6 text-xl text-gray-900">UX Score</h2>

      <div className="flex flex-col items-center">
        {/* Circular Progress */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mb-6"
        >
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie
                data={data}
                cx={100}
                cy={100}
                innerRadius={70}
                outerRadius={90}
                startAngle={90}
                endAngle={-270}
                dataKey="value"
                strokeWidth={0}
              >
                <Cell fill={scoreColor} />
                <Cell fill="#f3f4f6" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Score Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="text-5xl text-gray-900"
            >
              {score.toFixed(1)}
            </motion.div>
            <div className="text-sm text-gray-500">out of 10</div>
          </div>
        </motion.div>

        {/* Score Label */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="rounded-full px-4 py-2"
          style={{ backgroundColor: `${scoreColor}20`, color: scoreColor }}
        >
          <span className="font-medium">{scoreLabel}</span>
        </motion.div>

        <p className="mt-4 text-center text-sm text-gray-600">
          Your design shows {scoreLabel.toLowerCase()} UX quality with room for targeted improvements.
        </p>
      </div>
    </div>
  );
}
