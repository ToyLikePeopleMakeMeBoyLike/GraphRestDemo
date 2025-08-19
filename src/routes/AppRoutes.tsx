import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import HomePage from '../pages/HomePage';
import RestPlayground from '../pages/RestPlayground';
import GraphQLPlayground from '../pages/GraphQLPlayground';
import DataBuilder from '../pages/DataBuilder';
import NotFoundPage from '../pages/NotFoundPage';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="rest" element={<RestPlayground />} />
          <Route path="graphql" element={<GraphQLPlayground />} />
          <Route path="builder" element={<DataBuilder />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
