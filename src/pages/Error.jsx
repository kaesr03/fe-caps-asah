import { Link, useNavigate, useRouteError } from 'react-router-dom';

function Error() {
      const navigate = useNavigate();
  const error = useRouteError();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold">Something went wrong 😢</h1>
      <p className="text-gray-600">{error.data || error.message}</p>

      <Link onClick={() => navigate(-1)} className="mt-4 text-blue-600 hover:underline">
        &larr; Go back
      </Link>
    </div>
  );
}

export default Error;