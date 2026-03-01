function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white text-center px-6">
      
      {/* 404 Text */}
      <h1 className="text-8xl font-extrabold text-yellow-400 drop-shadow-lg">
        404
      </h1>

      {/* Message */}
      <h2 className="text-3xl font-semibold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 mt-2 max-w-md">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <a
        href="/"
        className="mt-6 px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-500 transition duration-300"
      >
        Go Back Home
      </a>

    </div>
  );
}

export default NotFound;