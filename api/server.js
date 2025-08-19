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
  }

  type User {
    id: ID!
    name: String
    email: String
    website: String
    posts(limit: Int): [Post]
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
  }
`;

const resolvers = {
  Query: {
    posts: async (_parent, args) => {
      const limit = args?.limit ?? 5;
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?_limit=${limit}`);
        return response.data;
      } catch (error) {
        throw new Error('Failed to fetch posts');
      }
    },
    users: async (_parent, args) => {
      const limit = args?.limit ?? 4;
      try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/users?_limit=${limit}`);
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
});

await server.start();

app.use(cors({ origin: 'http://localhost:5173' }));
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

app.use(
  '/graphql',
  expressMiddleware(server),
);

await new Promise((resolve) => httpServer.listen({ port: PORT }, resolve));

console.log(`🚀 Server ready at http://localhost:${PORT}/graphql`);