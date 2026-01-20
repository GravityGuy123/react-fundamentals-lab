import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-r from-red-400 to-pink-500 text-white px-6">
      
      <h1 className="text-9xl font-extrabold mb-6">404</h1>
      <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
      <p className="text-lg mb-8 text-center max-w-md">
        Oops! The page you are looking for doesn’t exist or has been moved.
      </p>

      <Link href="/">
        <span className="px-6 py-3 bg-white text-pink-500 font-semibold rounded-lg shadow-lg hover:bg-gray-100 transition">
          Go Back Home
        </span>
      </Link>

      {/* Optional decoration */}
      <div className="mt-12 flex gap-4">
        <div className="w-6 h-6 bg-white rounded-full animate-bounce"></div>
        <div className="w-6 h-6 bg-white rounded-full animate-bounce delay-150"></div>
        <div className="w-6 h-6 bg-white rounded-full animate-bounce delay-300"></div>
      </div>
    </div>
  );
}