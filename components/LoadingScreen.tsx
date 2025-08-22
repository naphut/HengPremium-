"use client"

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-800 to-blue-600 flex flex-col justify-center items-center z-50 transition-opacity duration-500">
      
      {/* Spinning Loader with Logo */}
      <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 animate-pulse">
        <div className="w-16 h-16 rounded-full border-4 border-white/30 border-t-white animate-spin flex items-center justify-center">
          {/* Logo inside spinner */}
          <img
            src="/hero-water-removebg-preview.png"
            alt="Mudita Water Logo"
            className="w-10 h-10 rounded-full"
          />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-white text-2xl font-bold mb-2 font-khmer text-center px-4">
        ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ
      </h1>

      {/* Subtitle */}
      <p className="text-white/80 text-lg text-center px-4">
        ទឹកបរិសុទ្ធ គុណភាពខ្ពស់
      </p>

      {/* Bouncing Dots */}
      <div className="mt-8 flex space-x-2">
        <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce"></div>
        <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
        <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
      </div>
    </div>
  )
}
