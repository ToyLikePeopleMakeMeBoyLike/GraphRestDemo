import React, { useState, useEffect } from 'react';
import { Code, Database, Globe, GitBranch, Users, MessageSquare, Loader2, CheckCircle, XCircle } from 'lucide-react';

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

interface User {
  id: number;
  name: string;
  email: string;
  website: string;
}

interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function App() {
  const [activeTab, setActiveTab] = useState<'rest' | 'graphql'>('rest');
  const [posts, setPosts] = useState<ApiResponse<Post[]>>({ data: null, loading: false, error: null });
  const [users, setUsers] = useState<ApiResponse<User[]>>({ data: null, loading: false, error: null });
  const [graphqlPosts, setGraphqlPosts] = useState<ApiResponse<Post[]>>({ data: null, loading: false, error: null });
  const [graphqlUsers, setGraphqlUsers] = useState<ApiResponse<User[]>>({ data: null, loading: false, error: null });
  const [newPost, setNewPost] = useState({ title: '', body: '' });

  // REST API Functions
  const fetchPosts = async () => {
    setPosts({ data: null, loading: true, error: null });
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
      const data = await response.json();
      setPosts({ data, loading: false, error: null });
    } catch (error) {
      setPosts({ data: null, loading: false, error: 'Failed to fetch posts' });
    }
  };

  const fetchUsers = async () => {
    setUsers({ data: null, loading: true, error: null });
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=4');
      const data = await response.json();
      setUsers({ data, loading: false, error: null });
    } catch (error) {
      setUsers({ data: null, loading: false, error: 'Failed to fetch users' });
    }
  };

  const createPost = async () => {
    if (!newPost.title || !newPost.body) return;
    
    setPosts(prev => ({ ...prev, loading: true }));
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
          title: newPost.title,
          body: newPost.body,
          userId: 1,
        }),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });
      const data = await response.json();
      setPosts(prev => ({ 
        data: prev.data ? [data, ...prev.data] : [data], 
        loading: false, 
        error: null 
      }));
      setNewPost({ title: '', body: '' });
    } catch (error) {
      setPosts(prev => ({ ...prev, loading: false, error: 'Failed to create post' }));
    }
  };

  // GraphQL API Functions
  const fetchGraphQLData = async () => {
    setGraphqlPosts({ data: null, loading: true, error: null });
    setGraphqlUsers({ data: null, loading: true, error: null });

    const query = `
      query {
        posts {
          id
          title
          body
        }
        users {
          id
          name
          email
        }
      }
    `;

    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query }),
      });

      const result = await response.json();

      if (result.errors) {
        throw new Error(result.errors.map((e: any) => e.message).join('\\n'));
      }
      
      setGraphqlPosts({ data: result.data.posts, loading: false, error: null });
      setGraphqlUsers({ data: result.data.users, loading: false, error: null });

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to fetch GraphQL data';
      setGraphqlPosts({ data: null, loading: false, error: errorMessage });
      setGraphqlUsers({ data: null, loading: false, error: errorMessage });
    }
  };

  const LoadingSpinner = () => (
    <div className="flex items-center justify-center p-8">
      <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
    </div>
  );

  const ErrorMessage = ({ message }: { message: string }) => (
    <div className="flex items-center p-4 bg-red-50 border border-red-200 rounded-lg">
      <XCircle className="w-5 h-5 text-red-500 mr-2" />
      <span className="text-red-700">{message}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
                <Database className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">API Demo Hub</h1>
                <p className="text-sm text-gray-600">Interactive REST & GraphQL Examples</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Code className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-500">Live Examples</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg mb-8 max-w-md">
          <button
            onClick={() => setActiveTab('rest')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'rest'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>REST API</span>
          </button>
          <button
            onClick={() => setActiveTab('graphql')}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all ${
              activeTab === 'graphql'
                ? 'bg-white text-purple-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <GitBranch className="w-4 h-4" />
            <span>GraphQL</span>
          </button>
        </div>

        {/* REST API Tab */}
        {activeTab === 'rest' && (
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
                {/* GET Posts */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900 flex items-center">
                      <MessageSquare className="w-5 h-5 mr-2 text-green-500" />
                      GET Posts
                    </h3>
                    <button
                      onClick={fetchPosts}
                      disabled={posts.loading}
                      className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      {posts.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch Posts'}
                    </button>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <code className="text-xs text-gray-600">
                      GET https://jsonplaceholder.typicode.com/posts
                    </code>
                  </div>

                  <div className="max-h-64 overflow-y-auto">
                    {posts.loading && <LoadingSpinner />}
                    {posts.error && <ErrorMessage message={posts.error} />}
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
                </div>

                {/* GET Users */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-gray-900 flex items-center">
                      <Users className="w-5 h-5 mr-2 text-purple-500" />
                      GET Users
                    </h3>
                    <button
                      onClick={fetchUsers}
                      disabled={users.loading}
                      className="bg-purple-500 hover:bg-purple-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      {users.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch Users'}
                    </button>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <code className="text-xs text-gray-600">
                      GET https://jsonplaceholder.typicode.com/users
                    </code>
                  </div>

                  <div className="max-h-64 overflow-y-auto">
                    {users.loading && <LoadingSpinner />}
                    {users.error && <ErrorMessage message={users.error} />}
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
                </div>
              </div>

              {/* POST Example */}
              <div className="mt-8 pt-6 border-t">
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                  POST New Post
                </h3>
                
                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <code className="text-xs text-gray-600">
                    POST https://jsonplaceholder.typicode.com/posts
                  </code>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Post title"
                      value={newPost.title}
                      onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <textarea
                      placeholder="Post content"
                      value={newPost.body}
                      onChange={(e) => setNewPost({ ...newPost, body: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={createPost}
                      disabled={posts.loading || !newPost.title || !newPost.body}
                      className="w-full bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      Create Post
                    </button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Request Body:</h4>
                    <pre className="text-xs text-gray-600 overflow-x-auto">
{JSON.stringify({
  title: newPost.title || "Post title",
  body: newPost.body || "Post content",
  userId: 1
}, null, 2)}
                    </pre>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* GraphQL Tab */}
        {activeTab === 'graphql' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="bg-purple-100 p-2 rounded-lg">
                    <GitBranch className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">GraphQL API Example</h2>
                    <p className="text-sm text-gray-600">Using a local Apollo Server</p>
                  </div>
                </div>
                <button
                  onClick={fetchGraphQLData}
                  disabled={graphqlPosts.loading || graphqlUsers.loading}
                  className="bg-purple-500 hover:bg-purple-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  {(graphqlPosts.loading || graphqlUsers.loading) ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch Data'}
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* GraphQL Posts */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <MessageSquare className="w-5 h-5 mr-2 text-green-500" />
                    Posts
                  </h3>
                  <div className="max-h-96 overflow-y-auto">
                    {(graphqlPosts.loading || graphqlUsers.loading) && <LoadingSpinner />}
                    {graphqlPosts.error && <ErrorMessage message={graphqlPosts.error} />}
                    {graphqlPosts.data && (
                      <div className="space-y-3">
                        {graphqlPosts.data.map((post) => (
                          <div key={post.id} className="bg-white p-4 rounded-lg border">
                            <h4 className="font-medium text-gray-900 line-clamp-1">{post.title}</h4>
                            <p className="text-sm text-gray-600 mt-1 line-clamp-2">{post.body}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* GraphQL Users */}
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-gray-900 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-blue-500" />
                    Users
                  </h3>
                  <div className="max-h-96 overflow-y-auto">
                    {(graphqlPosts.loading || graphqlUsers.loading) && <LoadingSpinner />}
                    {graphqlUsers.error && <ErrorMessage message={graphqlUsers.error} />}
                    {graphqlUsers.data && (
                      <div className="space-y-3">
                        {graphqlUsers.data.map((user) => (
                          <div key={user.id} className="bg-white p-4 rounded-lg border">
                            <h4 className="font-medium text-gray-900">{user.name}</h4>
                            <p className="text-sm text-gray-500">{user.email}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>Interactive demo showcasing REST API and GraphQL implementations</p>
        </footer>
      </div>
    </div>
  );
}

export default App;