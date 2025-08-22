"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/contexts/CartContext"
import SearchBar from "./SearchBar"

export default function Header() {
  const [currentTime, setCurrentTime] = useState("")
  const [currentDate, setCurrentDate] = useState("")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { getTotalItems, openCart } = useCart()

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date()
      const timeOptions: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }
      const dateOptions: Intl.DateTimeFormatOptions = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }

      setCurrentTime(now.toLocaleTimeString("km-KH", timeOptions))
      setCurrentDate(now.toLocaleDateString("km-KH", dateOptions))
    }

    updateDateTime()
    const interval = setInterval(updateDateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-lg z-40 transition-all duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <img
              src="/hero-water-removebg-preview.png"
              alt="ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ Logo"
              className="h-8 w-8 sm:h-10 sm:w-10"
            />
            <div>
              <h1 className="text-sm sm:text-lg font-bold text-blue-800 font-khmer">ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ</h1>
              <p className="text-xs text-gray-600 hidden sm:block">ទឹកបរិសុទ្ធ</p>
            </div>
          </div>

          <div className="hidden md:flex flex-1 justify-center mx-8">
            <SearchBar />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-blue-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 lg:space-x-8">
            <a
              href="#home"
              className="text-gray-700 hover:text-blue-600 transition-colors font-khmer text-sm lg:text-base"
            >
              ទំព័រដើម
            </a>
            <a
              href="#products"
              className="text-gray-700 hover:text-blue-600 transition-colors font-khmer text-sm lg:text-base"
            >
              ផលិតផល
            </a>
            <a
              href="#order"
              className="text-gray-700 hover:text-blue-600 transition-colors font-khmer text-sm lg:text-base"
            >
              បញ្ជាទិញ
            </a>
            <a
              href="#contact"
              className="text-gray-700 hover:text-blue-600 transition-colors font-khmer text-sm lg:text-base"
            >
              ទំនាក់ទំនង
            </a>
          </nav>

          {/* Date/Time and Cart */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="hidden lg:block text-right">
              <div className="text-sm font-semibold text-blue-800 font-khmer">{currentTime}</div>
              <div className="text-xs text-gray-600 font-khmer">{currentDate}</div>
            </div>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="relative bg-blue-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-1 sm:space-x-2 min-h-[44px]"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6"
                />
              </svg>
              <span className="font-khmer text-sm sm:text-base">កន្ត្រក</span>
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 sm:h-6 sm:w-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 py-4">
            <div className="px-4 mb-4">
              <SearchBar />
            </div>

            <nav className="flex flex-col space-y-4">
              <a
                href="#home"
                className="text-gray-700 hover:text-blue-600 transition-colors font-khmer px-4 py-2 text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ទំព័រដើម
              </a>
              <a
                href="#products"
                className="text-gray-700 hover:text-blue-600 transition-colors font-khmer px-4 py-2 text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ផលិតផល
              </a>
              <a
                href="#order"
                className="text-gray-700 hover:text-blue-600 transition-colors font-khmer px-4 py-2 text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                បញ្ជាទិញ
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-blue-600 transition-colors font-khmer px-4 py-2 text-base"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ទំនាក់ទំនង
              </a>
              {/* Mobile Time Display */}
              <div className="px-4 py-2 text-center border-t border-gray-100">
                <div className="text-sm font-semibold text-blue-800 font-khmer">{currentTime}</div>
                <div className="text-xs text-gray-600 font-khmer">{currentDate}</div>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
