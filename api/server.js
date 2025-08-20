import { ApolloServer } from '@apollo/server';
import axios from 'axios';
import cors from 'cors';
import express from 'express';
import { expressMiddleware } from '@apollo/server/express4';
import http from 'http';

const app = express();
const httpServer = http.createServer(app);
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

const typeDefs = `#graphql
  type Post {
    id: ID!
    title: String
    body: String
    userId: Int
    user: User
    comments(limit: Int): [Comment]
  }

  type User {
    id: ID!
    name: String
    email: String
    website: String
    posts(limit: Int): [Post]
  }

  type Comment {
    id: ID!
    name: String
    email: String
    body: String
    postId: Int
  }

  type Query {
    posts(limit: Int, userId: Int, q: String, title_like: String): [Post]
    users(limit: Int, q: String, name_like: String): [User]
    post(id: ID!): Post
    user(id: ID!): User
    searchPosts(q: String, title_like: String, limit: Int): [Post]
    comments(postId: ID, limit: Int): [Comment]
  }

  type Mutation {
    createPost(title: String!, body: String!, userId: Int!): Post
  }
`;

const resolvers = {
  Query: {
    posts: async (_parent, args) => {
      const { limit = 5, userId, q, title_like } = args ?? {};
      try {
        const params = new URLSearchParams();
        params.set('_limit', String(limit));
        if (userId != null) params.set('userId', String(userId));
        if (q) params.set('q', q);
        if (title_like) params.set('title_like', title_like);
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?${params.toString()}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch posts');
      }
    },
    users: async (_parent, args) => {
      const { limit = 4, q, name_like } = args ?? {};
      try {
        const params = new URLSearchParams();
        params.set('_limit', String(limit));
        if (q) params.set('q', q);
        if (name_like) params.set('name_like', name_like);
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users?${params.toString()}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch users');
      }
    },
    post: async (_parent, { id }) => {
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch post');
      }
    },
    user: async (_parent, { id }) => {
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch user');
      }
    },
    searchPosts: async (_parent, { q, title_like, limit }) => {
      try {
        const params = new URLSearchParams();
        if (title_like) params.set('title_like', title_like);
        if (q) params.set('q', q);
        params.set('_limit', String(limit ?? 10));
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?${params.toString()}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to search posts');
      }
    },
    comments: async (_parent, { postId, limit }) => {
      try {
        const params = new URLSearchParams();
        if (postId != null) params.set('postId', String(postId));
        params.set('_limit', String(limit ?? 10));
        const response = await axios.get(`https://jsonplaceholder.typicode.com/comments?${params.toString()}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch comments');
      }
    },
  },
  Mutation: {
    createPost: async (_parent, { title, body, userId }) => {
      try {
        const response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
          title,
          body,
          userId,
        }, {
          headers: { 'Content-Type': 'application/json; charset=UTF-8' },
        });
        return response.data;
      } catch (error) {
        throw new Error('Failed to create post');
      }
    },
  },
  Post: {
    user: async (parent) => {
      if (!parent?.userId) return null;
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${parent.userId}`);
        return response.data;
      } catch (error) {
        return null;
      }
    },
    comments: async (parent, args) => {
      const limit = args?.limit ?? 5;
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/comments?postId=${parent.id}&_limit=${limit}`);
        return response.data;
      } catch (error) {
        return [];
      }
    },
  },
  User: {
    posts: async (parent, args) => {
      const limit = args?.limit ?? 5;
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${parent.id}&_limit=${limit}`);
        return response.data;
      } catch (error) {
        return [];
      }
    },
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
  // Disable CSRF prevention in local dev; rely on CORS and same-origin policies
  csrfPrevention: false,
});

await server.start();

// CORS config: reflect localhost origins, no credentials
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (/^http:\/\/localhost:\d+$/.test(origin)) return callback(null, true);
    return callback(null, false);
  },
  credentials: false,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['content-type'],
};

app.use(express.json());

// Add a logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// health check
app.get('/', (req, res) => {
  res.send('ok');
});

// Preflight for GraphQL
app.options('/graphql', cors(corsOptions));

app.use(
  '/graphql',
  cors(corsOptions),
  expressMiddleware(server),
);

await new Promise((resolve) => httpServer.listen({ port: PORT }, resolve));

console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);