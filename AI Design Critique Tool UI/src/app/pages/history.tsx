import { FileText } from "lucide-react";

export function HistoryPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-8 py-12">
      <div className="mb-8">
        <h1 className="mb-3 text-3xl tracking-tight text-gray-900">
          Analysis History
        </h1>
        <p className="text-gray-600">
          View your previous design analyses and UX reports.
        </p>
      </div>

      {/* Empty State */}
      <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <FileText className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="mb-2 text-lg text-gray-900">No analyses yet</h3>
          <p className="text-gray-600">
            Your design analysis history will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}
