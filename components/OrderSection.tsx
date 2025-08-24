"use client"

import { useCart } from "@/contexts/CartContext"
import { useState, useEffect } from "react"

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

// Sample data that could be replaced with data from an API
const initialProducts: Product[] = [
  {
    id: "450ML",
    name: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ 330ML",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ៣៣០មល",
    size: "450ML",
    price: 3.0,
    unit: "៛ /មួយកេះ",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃ ១",
    image:
      "https://scontent.fpnh18-1.fna.fbcdn.net/v/t39.30808-6/494765364_122157444968487873_2892094012107061313_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gXHF8059iwIQ7kNvwFmq8Qz&_nc_oc=AdnMsp5zKcuLdpSilqKjPQj-byZYeKhN4pyXLu0W9BW-T4GkK53wwsvyTNUpg0F4ZuE&_nc_zt=23&_nc_ht=scontent.fpnh18-1.fna&_nc_gid=02jT_y0RdK3q6qznOQG6ew&oh=00_AfV275L_oP9fFsPZwv8XMzy-j9FGp1FYIxDD0i0Ct9ZShw&oe=68B0A255",
  },
  {
    id: "500ML",
    name: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ 500ML",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ៥០០មល",
    size: "500ML",
    price: 3.15,
    unit: "/៥០០មល",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃមួយយួរ ១",
    image:
      "https://scontent.fpnh18-1.fna.fbcdn.net/v/t39.30808-6/494765364_122157444968487873_2892094012107061313_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=gXHF8059iwIQ7kNvwFmq8Qz&_nc_oc=AdnMsp5zKcuLdpSilqKjPQj-byZYeKhN4pyXLu0W9BW-T4GkK53wwsvyTNUpg0F4ZuE&_nc_zt=23&_nc_ht=scontent.fpnh18-1.fna&_nc_gid=02jT_y0RdK3q6qznOQG6ew&oh=00_AfV275L_oP9fFsPZwv8XMzy-j9FGp1FYIxDD0i0Ct9ZShw&oe=68B0A255",
  },
  {
    id: "1500ML",
    name: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ 1.5L",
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
    name: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ 20L",
    nameKhmer: "ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ ២០លីត្រ",
    size: "20L",
    price: 1.0,
    unit: "/ដប",
    offer: "🎁 ទិញ ១០ ឥតគិតថ្លៃ ១",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/images/20l-jug-pcRTDWbdoit3RTaaGjEhKCzO7eaErr.png",
  },
]

export default function OrderSection() {
  const { addToCart } = useCart()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Simulate fetching products from an API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // In a real application, you would fetch from your API
        // const response = await fetch('/api/products');
        // const data = await response.json();
        
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // For demonstration, we'll use the initialProducts
        setProducts(initialProducts);
        setLoading(false);
      } catch (err) {
        setError('Failed to load products');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    })
  }

  if (loading) {
    return (
      <section id="order" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 font-khmer">បញ្ជាទិញឥឡូវ</h2>
          <div className="flex justify-center items-center h-64">
            <div className="text-xl font-khmer">កំពុងដំណើរការ...</div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="order" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 font-khmer">បញ្ជាទិញឥឡូវ</h2>
          <div className="flex justify-center items-center h-64">
            <div className="text-xl text-red-500 font-khmer">{error}</div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="order" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-800 font-khmer">បញ្ជាទិញឥឡូវ</h2>

        {products.length === 0 ? (
          <div className="text-center text-gray-500 font-khmer text-xl">
            មិនមានផលិតផលសម្រាប់លក់ឡើង
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {/* Card Header */}
                <div className="relative p-6 text-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-blue-600/20"></div>
                  <div className="relative z-10">
                    <div className="text-white text-sm font-semibold mb-2 font-khmer">ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ</div>
                    <div className="bg-white/25 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-bold mb-4 inline-block">
                      {product.size}
                    </div>
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-20 h-20 mx-auto object-contain"
                      onError={(e) => {
                        // Fallback image if the main image fails to load
                        e.currentTarget.src = "/placeholder.svg"
                      }}
                    />
                  </div>
                </div>

                {/* Card Content */}
                <div className="bg-white p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 font-khmer">{product.nameKhmer}</p>
                  <div className="text-2xl font-bold text-blue-600 mb-2">
                    ${product.price.toFixed(2)}
                    {product.unit}
                  </div>
                  <div className="text-sm text-green-600 mb-4 font-khmer">{product.offer}</div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors font-khmer"
                  >
                    បន្ថែមទៅកន្ត្រក
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
