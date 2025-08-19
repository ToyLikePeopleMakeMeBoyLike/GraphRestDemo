import { Link } from 'react-router-dom';
import { GitBranch, Globe, Hammer } from 'lucide-react';

export default function HomePage() {
  const card = 'bg-white rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow';
  const link = 'inline-flex items-center gap-2 text-sm text-blue-600 hover:underline mt-4';

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-900">Welcome</h2>
        <p className="text-gray-600 mt-2">Explore REST, GraphQL, and build JSON payloads visually.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className={card}>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">REST Playground</h3>
          </div>
          <p className="text-sm text-gray-600">Test typical REST flows: GET lists and POST create.</p>
          <Link to="/rest" className={link}>Open REST</Link>
        </div>

        <div className={card}>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-purple-100 p-2 rounded-lg">
              <GitBranch className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">GraphQL Playground</h3>
          </div>
          <p className="text-sm text-gray-600">Run arbitrary queries and mutations, inspect results.</p>
          <Link to="/graphql" className={link}>Open GraphQL</Link>
        </div>

        <div className={card}>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-amber-100 p-2 rounded-lg">
              <Hammer className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">JSON Builder</h3>
          </div>
          <p className="text-sm text-gray-600">Compose and validate JSON, copy or download.</p>
          <Link to="/builder" className={link}>Open Builder</Link>
        </div>
      </div>
    </div>
  );
}
