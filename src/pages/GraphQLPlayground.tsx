import { useState } from 'react';
import { GitBranch, Loader2, XCircle } from 'lucide-react';

export default function GraphQLPlayground() {
  const defaultQuery = `# Try the enhanced schema
query($limit:Int){
  posts(limit:$limit){ id title body user { id name email } }
  users(limit:4){ id name email posts(limit:2){ id title } }
}`;
  const [query, setQuery] = useState<string>(defaultQuery);
  const [variables, setVariables] = useState<string>(JSON.stringify({ limit: 5 }, null, 2));
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runQuery = async () => {
    setLoading(true);
    setError(null);
    setResult('');
    let vars: any = undefined;
    try {
      vars = variables ? JSON.parse(variables) : undefined;
    } catch (e) {
      setLoading(false);
      setError('Variables JSON is invalid');
      return;
    }

    try {
      const res = await fetch('http://localhost:4001/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables: vars }),
      });
      const data = await res.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e) {
      setError('Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <GitBranch className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">GraphQL Playground</h2>
              <p className="text-sm text-gray-600">Run queries and mutations against the local Apollo Server</p>
            </div>
          </div>
          <button onClick={runQuery} disabled={loading} className="bg-purple-500 hover:bg-purple-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Run'}
          </button>
        </div>

        {error && (
          <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg text-sm mb-4">
            <XCircle className="w-4 h-4 text-red-500 mr-2" />
            <span className="text-red-700">{error}</span>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Query</label>
            <textarea value={query} onChange={(e) => setQuery(e.target.value)} rows={16} className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Variables (JSON)</label>
            <textarea value={variables} onChange={(e) => setVariables(e.target.value)} rows={16} className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm" />
          </div>
        </div>

        <div className="mt-4">
          <label className="text-sm font-medium text-gray-700">Result</label>
          <pre className="bg-gray-50 p-3 rounded-lg text-xs text-gray-800 overflow-auto min-h-[150px]">{result || '// Run a query to see results here'}</pre>
        </div>
      </div>

      {/* About GraphQL */}
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">About GraphQL in this app</h3>
        <p className="text-sm text-gray-700 mb-4">
          Our schema models two core types: <code className="font-mono">Post</code> and <code className="font-mono">User</code>. A post belongs to a user, and a user can have many posts. This is captured as a typed relation and exposed via typed fields.
        </p>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-800">Schema overview</h4>
            <pre className="bg-gray-50 p-3 rounded-lg text-xs text-gray-800 overflow-auto">
{`type Post {
  id: ID!
  title: String
  body: String
  userId: Int
  user: User           # relation: resolve from userId
}

type User {
  id: ID!
  name: String
  email: String
  website: String
  posts(limit: Int): [Post]  # relation with argument
}

type Query {
  posts(limit: Int): [Post]
  users(limit: Int): [User]
  post(id: ID!): Post
  user(id: ID!): User
  searchPosts(q: String, title_like: String, limit: Int): [Post]
}

type Mutation {
  createPost(title: String!, body: String!, userId: Int!): Post
}`}
            </pre>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-800">Why this structure?</h4>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
              <li><strong>Relations are explicit:</strong> <code className="font-mono">Post.user</code> and <code className="font-mono">User.posts</code> express real data links.</li>
              <li><strong>Field-level selection:</strong> Clients ask only for fields they need (avoids over/under-fetching).</li>
              <li><strong>Args on fields/queries:</strong> e.g. <code className="font-mono">limit</code> trims data at the source.</li>
              <li><strong>Single endpoint:</strong> Compose multiple resources in one request instead of many REST calls.</li>
              <li><strong>Self-documenting:</strong> Strong types and introspection make APIs discoverable.</li>
            </ul>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-800">Sample Post (GraphQL object)</h4>
            <pre className="bg-gray-50 p-3 rounded-lg text-xs text-gray-800 overflow-auto">
{`{
  "id": "1",
  "title": "sunt aut facere repellat provident occaecati",
  "body": "quia et suscipit...",
  "userId": 1,
  "user": { "id": "1", "name": "Leanne Graham", "email": "leanne@example.com" }
}`}
            </pre>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium text-gray-800">Sample User (GraphQL object)</h4>
            <pre className="bg-gray-50 p-3 rounded-lg text-xs text-gray-800 overflow-auto">
{`{
  "id": "1",
  "name": "Leanne Graham",
  "email": "leanne@example.com",
  "website": "hildegard.org",
  "posts": [ { "id": "1", "title": "sunt aut facere..." }, { "id": "2", "title": "qui est esse" } ]
}`}
            </pre>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-medium text-gray-800">Benefits over REST (here)</h4>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li><strong>Less chattiness:</strong> One query can fetch posts and their authors together.</li>
            <li><strong>Precise payloads:</strong> Request exactly the fields you need, reducing bandwidth and parsing.</li>
            <li><strong>Typed contract:</strong> Safer changes and better tooling (validation, autocomplete, docs).</li>
            <li><strong>Composable queries:</strong> Clients shape responses (no need for new endpoints for new views).</li>
            <li><strong>Easy pagination/filters:</strong> Arguments like <code className="font-mono">limit</code> and <code className="font-mono">searchPosts</code> demonstrate server-side slicing and search.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
