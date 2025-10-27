import Link from "next/link";

export default function BlogNotFound() {
  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-red-500">404</h1>
        <p className="mt-4 text-lg text-gray-700">Oops! Page not found.</p>
        <p className="mt-2 text-gray-500">
          The blog page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block px-4 py-2 text-white bg-blue-500 rounded hover:bg-blue-600"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
