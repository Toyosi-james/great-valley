const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4 py-8">
      <div
        className="
          w-full max-w-md sm:max-w-lg md:max-w-xl
          rounded-3xl
          bg-black/80 backdrop-blur-md
          border border-neutral-800
          shadow-2xl
          p-6 sm:p-8
          flex flex-col justify-center
        "
      >
        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 flex items-center justify-center font-bold text-lg text-white">
            G
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-wide text-white/90">
            Great Valley
          </h2>
        </div>

        {children}

        {/* Footer */}
        <div className="mt-10 border-t border-neutral-800 pt-5 text-center text-xs text-neutral-500">
          support@brandname.com · Lagos, Nigeria<br />
          © {new Date().getFullYear()} Great Valley
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;