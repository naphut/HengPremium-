"use client"

import { useState, useEffect, useRef } from "react"
import { useCart } from "@/contexts/CartContext"

interface Product {
  id: string
  name: string
  nameKhmer: string
  size: string
  price: number
  unit: string
  offer: string
  image: string
}


const products = [
  {
    id: "330ML",
    name: "Heng Heng Premium Water 330ML",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ៣៣០មល",
    size: "330ML",
    price: 3.0,
    unit: "/៥០០មល",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃ ១",
    image:
      "https://scontent.fpnh18-1.fna.fbcdn.net/v/t39.30808-6/494765364_122157444968487873_2892094012107061313_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gXHF8059iwIQ7kNvwFmq8Qz&_nc_oc=AdnMsp5zKcuLdpSilqKjPQj-byZYeKhN4pyXLu0W9BW-T4GkK53wwsvyTNUpg0F4ZuE&_nc_zt=23&_nc_ht=scontent.fpnh18-1.fna&_nc_gid=02jT_y0RdK3q6qznOQG6ew&oh=00_AfV275L_oP9fFsPZwv8XMzy-j9FGp1FYIxDD0i0Ct9ZShw&oe=68B0A255",
  },
  {
    id: "500ML",
    name: "Heng Heng Premium Water 500ML",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ៥០០មល",
    size: "500ML",
    price: 3.15,
    unit: "/៥០០មល",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃ ១",
    image:
      "https://scontent.fpnh18-1.fna.fbcdn.net/v/t39.30808-6/494765364_122157444968487873_2892094012107061313_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gXHF8059iwIQ7kNvwFmq8Qz&_nc_oc=AdnMsp5zKcuLdpSilqKjPQj-byZYeKhN4pyXLu0W9BW-T4GkK53wwsvyTNUpg0F4ZuE&_nc_zt=23&_nc_ht=scontent.fpnh18-1.fna&_nc_gid=02jT_y0RdK3q6qznOQG6ew&oh=00_AfV275L_oP9fFsPZwv8XMzy-j9FGp1FYIxDD0i0Ct9ZShw&oe=68B0A255",
  },
  {
    id: "1500ML",
    name: "Heng Heng Premium Water 1.5L",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ១.៥លីត្រ",
    size: "1500ML",
    price: 4.2,
    unit: "/៥០០មល",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃ ១",
    image:
      "https://scontent.fpnh18-1.fna.fbcdn.net/v/t39.30808-6/494765364_122157444968487873_2892094012107061313_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gXHF8059iwIQ7kNvwFmq8Qz&_nc_oc=AdnMsp5zKcuLdpSilqKjPQj-byZYeKhN4pyXLu0W9BW-T4GkK53wwsvyTNUpg0F4ZuE&_nc_zt=23&_nc_ht=scontent.fpnh18-1.fna&_nc_gid=02jT_y0RdK3q6qznOQG6ew&oh=00_AfV275L_oP9fFsPZwv8XMzy-j9FGp1FYIxDD0i0Ct9ZShw&oe=68B0A255",
  },
  {
    id: "20L",
    name: "Heng Heng Premium Water 20L",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ២០លីត្រ",
    size: "20L",
    price: 1.0,
    unit: "/ដប",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃ ១",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/images/20l-jug-pcRTDWbdoit3RTaaGjEhKCzO7eaErr.png",
  },
]

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const searchRef = useRef<HTMLDivElement>(null)
  const { addToCart } = useCart()

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.nameKhmer.includes(searchQuery) ||
          product.size.toLowerCase().includes(searchQuery.toLowerCase()),
      )
      setFilteredProducts(filtered)
    } else {
      setFilteredProducts([])
    }
  }, [searchQuery])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
    setIsSearchOpen(false)
    setSearchQuery("")
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsSearchOpen(false)
    setSearchQuery("")
  }

  return (
    <div className="relative" ref={searchRef}>
      {/* Search Input */}
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onFocus={() => setIsSearchOpen(true)}
          placeholder="ស្វែងរកផលិតផល..."
          className="w-full sm:w-64 lg:w-80 px-4 py-2 pl-10 pr-4 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white/90 backdrop-blur-sm font-khmer"
        />
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        {searchQuery && (
          <button
            onClick={() => {
              setSearchQuery("")
              setIsSearchOpen(false)
            }}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <svg
              className="h-4 w-4 text-gray-400 hover:text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {isSearchOpen && (searchQuery.trim() || filteredProducts.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-50 max-h-96 overflow-y-auto">
          {searchQuery.trim() && filteredProducts.length === 0 ? (
            <div className="p-4 text-center text-gray-500 font-khmer">
              <div className="text-4xl mb-2">🔍</div>
              <p>រកមិនឃើញផលិតផល "{searchQuery}"</p>
              <p className="text-sm mt-1">សូមព្យាយាមស្វែងរកដោយប្រើពាក្យគន្លឹះផ្សេង</p>
            </div>
          ) : (
            <>
              {/* Quick Navigation */}
              {!searchQuery.trim() && (
                <div className="p-3 border-b border-gray-100">
                  <h3 className="text-sm font-semibold text-gray-700 font-khmer mb-2">ចូលទៅកាន់</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => scrollToSection("products")}
                      className="text-left px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded font-khmer transition-colors"
                    >
                      📦 ផលិតផល
                    </button>
                    <button
                      onClick={() => scrollToSection("order")}
                      className="text-left px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded font-khmer transition-colors"
                    >
                      🛒 បញ្ជាទិញ
                    </button>
                    <button
                      onClick={() => scrollToSection("contact")}
                      className="text-left px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded font-khmer transition-colors"
                    >
                      📞 ទំនាក់ទំនង
                    </button>
                    <button
                      onClick={() => scrollToSection("home")}
                      className="text-left px-3 py-2 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded font-khmer transition-colors"
                    >
                      🏠 ទំព័រដើម
                    </button>
                  </div>
                </div>
              )}

              {/* Product Results */}
              {filteredProducts.length > 0 && (
                <div className="p-3">
                  <h3 className="text-sm font-semibold text-gray-700 font-khmer mb-2">ផលិតផលដែលរកឃើញ</h3>
                  <div className="space-y-2">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-10 h-10 object-contain flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-semibold text-gray-800 truncate">{product.nameKhmer}</h4>
                          <p className="text-xs text-gray-600">{product.size}</p>
                          <p className="text-sm font-semibold text-blue-600">
                            ${product.price.toFixed(2)}
                            {product.unit}
                          </p>
                        </div>
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-xs font-khmer hover:bg-blue-700 transition-colors flex-shrink-0"
                        >
                          បន្ថែម
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
