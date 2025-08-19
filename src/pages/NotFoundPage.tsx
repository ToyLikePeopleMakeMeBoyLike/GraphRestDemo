import { Ghost } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 text-center px-4">
      <div className="bg-white p-12 rounded-2xl shadow-xl max-w-md w-full">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-purple-100 rounded-full">
            <Ghost className="w-16 h-16 text-purple-600" />
          </div>
        </div>
        <h1 className="text-5xl font-extrabold text-gray-900 mb-2">404</h1>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Oops! Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          It seems you've stumbled upon a page that doesn't exist.
          Maybe it was abducted by ghosts?
        </p>
        <Link
          to="/"
          className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
        >
          Go Back Home
        </Link>
      </div>
      <p className="mt-8 text-sm text-gray-500">
        Inspired by creative 404 pages.
      </p>
    </div>
  );
};

export default NotFoundPage; 