import { useState } from 'react';
import { Globe, Loader2, MessageSquare, Users, CheckCircle, XCircle } from 'lucide-react';

interface Post { id: number; title: string; body: string; userId: number }
interface User { id: number; name: string; email: string; website: string }
interface ApiResponse<T> { data: T | null; loading: boolean; error: string | null }

export default function RestPlayground() {
  const [posts, setPosts] = useState<ApiResponse<Post[]>>({ data: null, loading: false, error: null });
  const [users, setUsers] = useState<ApiResponse<User[]>>({ data: null, loading: false, error: null });
  const [newPost, setNewPost] = useState({ title: '', body: '' });
  const [showPostsRaw, setShowPostsRaw] = useState(false);
  const [showUsersRaw, setShowUsersRaw] = useState(false);

  const Loading = () => (
    <div className="flex items-center justify-center p-8">
      <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
    </div>
  );
  const ErrorMsg = ({ message }: { message: string }) => (
    <div className="flex items-center p-3 bg-red-50 border border-red-200 rounded-lg text-sm">
      <XCircle className="w-4 h-4 text-red-500 mr-2" />
      <span className="text-red-700">{message}</span>
    </div>
  );

  const fetchPosts = async () => {
    setPosts({ data: null, loading: true, error: null });
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
      const data = await res.json();
      setPosts({ data, loading: false, error: null });
    } catch {
      setPosts({ data: null, loading: false, error: 'Failed to fetch posts' });
    }
  };

  const fetchUsers = async () => {
    setUsers({ data: null, loading: true, error: null });
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=4');
      const data = await res.json();
      setUsers({ data, loading: false, error: null });
    } catch {
      setUsers({ data: null, loading: false, error: 'Failed to fetch users' });
    }
  };

  const createPost = async () => {
    if (!newPost.title || !newPost.body) return;
    setPosts((prev) => ({ ...prev, loading: true }));
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        body: JSON.stringify({ ...newPost, userId: 1 }),
      });
      const data = await res.json();
      setPosts((prev) => ({ data: prev.data ? [data, ...prev.data] : [data], loading: false, error: null }));
      setNewPost({ title: '', body: '' });
    } catch {
      setPosts((prev) => ({ ...prev, loading: false, error: 'Failed to create post' }));
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Globe className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">REST API Examples</h2>
              <p className="text-sm text-gray-600">Using JSONPlaceholder API</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-green-500" /> GET Posts
              </h3>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowPostsRaw((v) => !v)} className="px-3 py-2 text-sm rounded-lg border hover:bg-gray-50">
                  {showPostsRaw ? 'Hide Raw' : 'Show Raw'}
                </button>
                <button onClick={fetchPosts} disabled={posts.loading} className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  {posts.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch Posts'}
                </button>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <code className="text-xs text-gray-600">GET https://jsonplaceholder.typicode.com/posts</code>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {posts.loading && <Loading />}
              {posts.error && <ErrorMsg message={posts.error} />}
              {posts.data && (
                <div className="space-y-3">
                  {posts.data.map((post) => (
                    <div key={post.id} className="bg-white p-4 rounded-lg border">
                      <h4 className="font-medium text-gray-900 line-clamp-1">{post.title}</h4>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{post.body}</p>
                      <span className="text-xs text-blue-500 mt-2 inline-block">ID: {post.id}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {showPostsRaw && posts.data && (
              <div className="bg-gray-50 p-3 rounded-lg border">
                <h4 className="text-xs font-medium text-gray-700 mb-2">Raw JSON (Posts)</h4>
                <pre className="text-xs text-gray-800 overflow-auto max-h-56">{JSON.stringify(posts.data, null, 2)}</pre>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900 flex items-center">
                <Users className="w-5 h-5 mr-2 text-purple-500" /> GET Users
              </h3>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowUsersRaw((v) => !v)} className="px-3 py-2 text-sm rounded-lg border hover:bg-gray-50">
                  {showUsersRaw ? 'Hide Raw' : 'Show Raw'}
                </button>
                <button onClick={fetchUsers} disabled={users.loading} className="bg-purple-500 hover:bg-purple-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  {users.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch Users'}
                </button>
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <code className="text-xs text-gray-600">GET https://jsonplaceholder.typicode.com/users</code>
            </div>
            <div className="max-h-64 overflow-y-auto">
              {users.loading && <Loading />}
              {users.error && <ErrorMsg message={users.error} />}
              {users.data && (
                <div className="space-y-3">
                  {users.data.map((user) => (
                    <div key={user.id} className="bg-white p-4 rounded-lg border">
                      <h4 className="font-medium text-gray-900">{user.name}</h4>
                      <p className="text-sm text-gray-600">{user.email}</p>
                      <a href={`http://${user.website}`} className="text-xs text-purple-500 hover:underline">{user.website}</a>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {showUsersRaw && users.data && (
              <div className="bg-gray-50 p-3 rounded-lg border">
                <h4 className="text-xs font-medium text-gray-700 mb-2">Raw JSON (Users)</h4>
                <pre className="text-xs text-gray-800 overflow-auto max-h-56">{JSON.stringify(users.data, null, 2)}</pre>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t">
          <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-green-500" /> POST New Post
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <input type="text" placeholder="Post title" value={newPost.title} onChange={(e) => setNewPost({ ...newPost, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <textarea placeholder="Post content" value={newPost.body} onChange={(e) => setNewPost({ ...newPost, body: e.target.value })} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              <button onClick={createPost} disabled={posts.loading || !newPost.title || !newPost.body} className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium">
                Create Post
              </button>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Request Body:</h4>
              <pre className="text-xs text-gray-600 overflow-x-auto">{JSON.stringify({ title: newPost.title || 'Post title', body: newPost.body || 'Post content', userId: 1 }, null, 2)}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
