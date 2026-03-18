import { Link } from "react-router";
import { TrendingUp, Clock, Target, ArrowRight } from "lucide-react";

export function DashboardPage() {
  return (
    <div className="mx-auto max-w-[1600px] px-8 py-12">
      {/* Hero Section */}
      <div className="mb-12">
        <h1 className="mb-3 text-4xl tracking-tight text-gray-900">
          Welcome to Design AI Critic
        </h1>
        <p className="text-lg text-gray-600">
          Upload your UI designs and get instant AI-powered UX feedback to improve user experience.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
              <Target className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <h3 className="mb-1 text-2xl text-gray-900">0</h3>
          <p className="text-sm text-gray-600">Designs Analyzed</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <h3 className="mb-1 text-2xl text-gray-900">--</h3>
          <p className="text-sm text-gray-600">Average UX Score</p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50">
              <Clock className="h-5 w-5 text-purple-600" />
            </div>
          </div>
          <h3 className="mb-1 text-2xl text-gray-900">0</h3>
          <p className="text-sm text-gray-600">Recent Analyses</p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="rounded-2xl border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl tracking-tight text-gray-900">
            Ready to improve your designs?
          </h2>
          <p className="mb-8 text-lg text-gray-600">
            Get instant AI-powered feedback on visual hierarchy, accessibility, layout balance, and more.
          </p>
          <Link
            to="/analyze"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700"
          >
            Start Analyzing
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
