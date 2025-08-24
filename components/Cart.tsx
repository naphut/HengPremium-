"use client"

import { useCart } from "@/contexts/CartContext"
import { useState } from "react"
import Swal from "sweetalert2"

export default function Cart() {
  const { items, isOpen, closeCart, updateQuantity, removeFromCart, clearCart, getTotalPrice } = useCart()

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    coordinates: "",
    locationName: "", // Added for detailed location
  })

  const [showCustomerForm, setShowCustomerForm] = useState(false)
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)

  const isCustomerInfoValid = () => {
    return customerInfo.name.trim() !== "" && customerInfo.phone.trim() !== "" && customerInfo.address.trim() !== ""
  }

  const detectLocation = () => {
    setIsDetectingLocation(true)

    if (!navigator.geolocation) {
      Swal.fire({
        icon: "error",
        title: "មិនអាចកំណត់ទីតាំងបាន",
        text: "ការកំណត់ទីតាំងមិនត្រូវបានគាំទ្រដោយកម្មវិធីរុករករបស់អ្នកទេ",
        confirmButtonText: "យល់ព្រម",
        confirmButtonColor: "#3B82F6",
      })
      setIsDetectingLocation(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          const coordinates = `${latitude}, ${longitude}`
          const apiKey = process.env.NEXT_PUBLIC_OPENCAGE_API_KEY || "3e05f36cd03340098d15d81f17d3ad52"

          const response = await fetch(
            `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=${apiKey}&language=km&limit=3`,
          )

          if (response.ok) {
            const data = await response.json()
            if (data.results && data.results.length > 0) {
              const result = data.results[0]
              const components = result.components || {}
              const locationParts = []
              if (components.house_number) locationParts.push(`ផ្ទះលេខ ${components.house_number}`)
              if (components.road) locationParts.push(components.road)
              if (components.neighbourhood) locationParts.push(components.neighbourhood)
              if (components.suburb) locationParts.push(components.suburb)
              if (components.city_district) locationParts.push(components.city_district)
              if (components.city || components.town) locationParts.push(components.city || components.town)
              if (components.state) locationParts.push(components.state)

              const detailedLocationName = locationParts.join(", ") || result.formatted

              setCustomerInfo({
                ...customerInfo,
                address: result.formatted || coordinates,
                city: components.city || components.town || components.state || "",
                coordinates: coordinates,
                locationName: detailedLocationName,
              })
            } else {
              setCustomerInfo({
                ...customerInfo,
                address: coordinates,
                coordinates: coordinates,
                locationName: `GPS: ${coordinates}`,
              })
            }
          } else {
            setCustomerInfo({
              ...customerInfo,
              address: coordinates,
              coordinates: coordinates,
              locationName: `GPS: ${coordinates}`,
            })
          }
        } catch (error) {
          console.error("Error getting address:", error)
          const coordinates = `${position.coords.latitude}, ${position.coords.longitude}`
          setCustomerInfo({
            ...customerInfo,
            address: coordinates,
            coordinates: coordinates,
            locationName: `GPS: ${coordinates}`,
          })
        }

        setIsDetectingLocation(false)
      },
      (error) => {
        console.error("Geolocation error:", error)
        Swal.fire({
          icon: "warning",
          title: "បញ្ហាកំណត់ទីតាំង",
          text: "មិនអាចកំណត់ទីតាំងបានទេ។ សូមពិនិត្យការកំណត់នៃកម្មវិធីរុករក។",
          confirmButtonText: "យល់ព្រម",
          confirmButtonColor: "#3B82F6",
        })
        setIsDetectingLocation(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 15000, // Aligned with ContactSection
        maximumAge: 30000, // Aligned with ContactSection
      },
    )
  }

  const handleCheckout = async () => {
    if (items.length === 0) return

    const orderDetails = items
      .map((item) => `• ${item.name} x${item.quantity} = $${(item.price * item.quantity).toFixed(2)}`)
      .join("\n")

    const orderNumber = Math.floor(Math.random() * 10000) + 1000
    const currentTime = new Date().toLocaleString("km-KH", {
      timeZone: "Asia/Phnom_Penh",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })

    const message = `
🌊 បញ្ជាទិញថ្មី - ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ

📋 លេខបញ្ជាទិញ: #${orderNumber}

📦 ផលិតផលបានបញ្ជាទិញ:
${orderDetails}

💰 សរុបរួម: $${getTotalPrice().toFixed(2)}

⏰ ពេលវេលាបញ្ជាទិញ: ${currentTime}

👤 ព័ត៌មានអតិថិជន:
📱 លេខទូរស័ព្ទ: ${customerInfo.phone}
👤 ឈ្មោះ: ${customerInfo.name}

📍 ព័ត៌មានទីតាំង:
🏠 អាសយដ្ឋាន: ${customerInfo.address}${customerInfo.city ? `\n🏙️ ទីក្រុង/ខេត្ត: ${customerInfo.city}` : ""}${customerInfo.locationName ? `\n📍 ទីតាំងពិស្តារ: ${customerInfo.locationName}` : ""}${customerInfo.coordinates ? `\n🗺️ GPS: ${customerInfo.coordinates}` : ""}

🚚 ការដឹកជញ្ជូន: ដឹកជញ្ជូនដោយឥតគិតថ្លៃក្នុងរាជធានីភ្នំពេញ

✅ ស្ថានភាព: កំពុងរង់ចាំការបញ្ជាក់

📞 សូមទាក់ទងអតិថិជនដើម្បីបញ្ជាក់ការបញ្ជាទិញ និងព័ត៌មានដឹកជញ្ជូន
    `

    try {
      const botToken = "8345039578:AAEIrg0j2iBUFxk1vROAJ7EZi0aLtJ8Qy_0"
      const chatId = "1370528680"

      console.log("[v0] Starting checkout process...")
      console.log("[v0] Bot Token:", botToken.substring(0, 10) + "...")
      console.log("[v0] Chat ID:", chatId)
      console.log("[v0] Order Number:", orderNumber)
      console.log("[v0] Customer Info:", customerInfo)
      console.log("[v0] Message length:", message.length)

      // Send location if coordinates are available
      if (customerInfo.coordinates) {
        const [lat, lng] = customerInfo.coordinates.split(", ")
        const locationResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendLocation`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            latitude: Number.parseFloat(lat),
            longitude: Number.parseFloat(lng),
          }),
        })

        if (locationResponse.ok) {
          console.log("[v0] Location sent successfully to Telegram")
        } else {
          console.log("[v0] Failed to send location to Telegram")
        }
      }

      const imagePromises = items.map(async (item, index) => {
        if (item.image && !item.image.includes("placeholder.svg")) {
          try {
            const imageResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendPhoto`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                chat_id: chatId,
                photo: item.image,
                caption: `📦 ${item.name}\n💧 ចំនួន: ${item.quantity}\n💰 តម្លៃ: $${(item.price * item.quantity).toFixed(2)}`,
                parse_mode: "HTML",
              }),
            })

            if (imageResponse.ok) {
              console.log(`[v0] Product image ${index + 1} sent successfully`)
            } else {
              console.log(`[v0] Failed to send product image ${index + 1}`)
            }
          } catch (error) {
            console.log(`[v0] Error sending product image ${index + 1}:`, error)
          }
        }
      })

      await Promise.all(imagePromises)

      console.log("[v0] Sending order details to Telegram...")
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      })

      console.log("[v0] Telegram API response status:", response.status)
      console.log("[v0] Telegram API response ok:", response.ok)

      if (response.ok) {
        const responseData = await response.json()
        console.log("[v0] Telegram API success response:", responseData)
        console.log("[v0] Order sent successfully to Telegram")

        await Swal.fire({
          icon: "success",
          title: "បញ្ជាទិញបានជោគជ័យ!",
          html: `
            <div class="text-left">
              <p class="mb-2"><strong>🎉 បញ្ជាទិញ #${orderNumber} បានផ្ញើទៅ Telegram ដោយជោគជ័យ!</strong></p>
              <p class="mb-2">📸 រូបភាពផលិតផល និងព័ត៌មានលម្អិតបានផ្ញើរួចរាល់</p>
              ${customerInfo.locationName ? `<p class="mb-2">📍 ទីតាំងលម្អិត: ${customerInfo.locationName}</p>` : ""}
              ${customerInfo.coordinates ? `<p class="mb-2">🗺️ ទីតាំង GPS បានផ្ញើរួចរាល់</p>` : ""}
              <p class="mb-2">🚚 យើងនឹងទាក់ទងអ្នកក្នុងរយៈពេល 15-30 នាទីដើម្បីបញ្ជាក់ការបញ្ជាទិញ និងព័ត៌មានដឹកជញ្ជូន។</p>
              <p class="mb-0">📞 ទូរស័ព្ទបន្ទាន់: 012 345 678</p>
            </div>
          `,
          confirmButtonText: "យល់ព្រម",
          confirmButtonColor: "#10B981",
          timer: 6000,
          timerProgressBar: true,
        })

        setCustomerInfo({ name: "", phone: "", address: "", city: "", coordinates: "", locationName: "" })
        setShowCustomerForm(false)
        clearCart()
        closeCart()
      } else {
        const errorData = await response.json()
        console.error("[v0] Telegram API error response:", errorData)

        Swal.fire({
          icon: "error",
          title: "បញ្ហាក្នុងការផ្ញើបញ្ជាទិញ",
          html: `
            <div class="text-left">
              <p class="mb-2">❌ មានបញ្ហាក្នុងការផ្ញើទៅ Telegram:</p>
              <p class="mb-2 text-red-600">${errorData.description || "Unknown error"}</p>
              <p class="mb-0">🔧 សូមពិនិត្យ Bot Token និង Chat ID។</p>
            </div>
          `,
          confirmButtonText: "យល់ព្រម",
          confirmButtonColor: "#EF4444",
        })
      }
    } catch (error) {
      console.error("[v0] Network or other error:", error)

      Swal.fire({
        icon: "error",
        title: "បញ្ហាការតភ្ជាប់",
        text: "🌐 មានបញ្ហាក្នុងការផ្ញើបញ្ជាទិញ។ សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិត និងព្យាយាមម្តងទៀត។",
        confirmButtonText: "យល់ព្រម",
        confirmButtonColor: "#EF4444",
      })
    }
  }

  const handleProceedToCustomerInfo = () => {
    setShowCustomerForm(true)
  }

  const handleBackToCart = () => {
    setShowCustomerForm(false)
  }

  const handleClearCart = async () => {
    const result = await Swal.fire({
      icon: "question",
      title: "សម្អាតកន្ត្រក?",
      text: "តើអ្នកពិតជាចង់លុបផលិតផលទាំងអស់ចេញពីកន្ត្រកមែនទេ?",
      showCancelButton: true,
      confirmButtonText: "បាទ/ចាស សម្អាត",
      cancelButtonText: "បោះបង់",
      confirmButtonColor: "#EF4444",
      cancelButtonColor: "#6B7280",
    })

    if (result.isConfirmed) {
      clearCart()
      Swal.fire({
        icon: "success",
        title: "បានសម្អាត!",
        text: "កន្ត្រករបស់អ្នកត្រូវបានសម្អាតរួចរាល់",
        timer: 2000,
        showConfirmButton: false,
      })
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 transition-opacity" onClick={closeCart} />
      <div className="fixed right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-xl z-50 transform transition-transform">
        <div className="flex flex-col h-full">
          <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-semibold font-khmer">
              {showCustomerForm ? "ព័ត៌មានអតិថិជន " : "កន្ត្រកទិញទំនិញ"}
            </h2>
            <button
              onClick={closeCart}
              className="text-white hover:text-gray-200 text-2xl min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              ×
            </button>
          </div>

          {!showCustomerForm ? (
            <>
              <div className="flex-1 overflow-y-auto p-4">
                {items.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="text-gray-400 text-4xl sm:text-6xl mb-4">🛒</div>
                    <p className="text-gray-500 font-khmer text-sm sm:text-base">កន្ត្រករបស់អ្នកទទេ</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={item.id} className="bg-gray-50 rounded-lg p-3 sm:p-4">
                        <div className="flex items-center space-x-3">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-800 text-sm sm:text-base truncate">{item.name}</h3>
                            <p className="text-blue-600 font-semibold text-sm sm:text-base">${item.price.toFixed(2)}</p>
                          </div>
                          <div className="flex items-center space-x-1 sm:space-x-2">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 text-lg font-bold min-h-[44px] min-w-[44px]"
                            >
                              -
                            </button>
                            <span className="w-8 text-center font-semibold text-sm sm:text-base">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 text-lg font-bold min-h-[44px] min-w-[44px]"
                            >
                              +
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-500 hover:text-red-700 ml-2 text-lg min-h-[44px] min-w-[44px] flex items-center justify-center"
                            >
                              🗑️
                            </button>
                          </div>
                        </div>
                        <div className="text-right mt-2">
                          <span className="font-semibold text-gray-800 text-sm sm:text-base">
                            សរុប: ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {items.length > 0 && (
                <div className="border-t p-4 space-y-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span className="font-khmer text-base sm:text-lg">សរុបរួម:</span>
                    <span className="text-base sm:text-lg">${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="space-y-3">
                    <button
                      onClick={handleProceedToCustomerInfo}
                      className="w-full bg-green-600 text-white py-3 sm:py-4 rounded-lg font-semibold hover:bg-green-700 transition-colors font-khmer text-base sm:text-lg min-h-[48px]"
                    >
                      បន្តទៅបញ្ជាទិញ
                    </button>
                    <button
                      onClick={handleClearCart}
                      className="w-full bg-gray-300 text-gray-700 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors font-khmer text-sm sm:text-base min-h-[44px]"
                    >
                      សម្អាតកន្ត្រក
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-4">
                  <div className="bg-blue-50 p-3 sm:p-4 rounded-lg">
                    <h3 className="font-semibold text-blue-800 font-khmer mb-2 text-sm sm:text-base">សរុបការបញ្ជាទិញ</h3>
                    <div className="text-xs sm:text-sm text-blue-700">
                      {items.map((item) => (
                        <div key={item.id} className="flex justify-between">
                          <span className="truncate mr-2">
                            {item.name} x{item.quantity}
                          </span>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="border-t pt-2 mt-2 font-semibold">
                        <div className="flex justify-between">
                          <span>សរុបរួម:</span>
                          <span>${getTotalPrice().toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 font-khmer mb-1">ឈ្មោះពេញ *</label>
                      <input
                        type="text"
                        value={customerInfo.name}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                        className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base sm:text-sm"
                        placeholder="បញ្ចូលឈ្មោះរបស់អ្នក"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 font-khmer mb-1">លេខទូរស័ព្ទ *</label>
                      <input
                        type="tel"
                        value={customerInfo.phone}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                        className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base sm:text-sm"
                        placeholder="012 345 678"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 font-khmer mb-1">អាសយដ្ឋាន *</label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <textarea
                          value={customerInfo.address}
                          onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                          className="flex-1 px-3 py-3 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base sm:text-sm"
                          placeholder="បញ្ចូលអាសយដ្ឋានសម្រាប់ដឹកជញ្ជូន"
                          rows={3}
                          required
                        />
                        <button
                          type="button"
                          onClick={detectLocation}
                          disabled={isDetectingLocation}
                          className="bg-green-500 text-white px-3 py-3 sm:py-2 rounded-lg hover:bg-green-600 transition-colors font-khmer disabled:opacity-50 text-sm whitespace-nowrap min-h-[48px] sm:min-h-[44px]"
                        >
                          {isDetectingLocation ? "កំពុងស្វែងរក..." : "📍 រកទីតាំង"}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 font-khmer mb-1">ខេត្ត/ក្រុង/ខណ្ឌ</label>
                      <input
                        type="text"
                        value={customerInfo.city}
                        onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                        className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base sm:text-sm"
                        placeholder="ភ្នំពេញ/បាត់ដំបង/សៀមរាប"
                      />
                    </div>
                    {(customerInfo.coordinates || customerInfo.locationName) && (
                      <div className="bg-green-50 p-3 rounded-lg space-y-2">
                        <p className="text-sm text-green-800 font-khmer">📍 ទីតាំងបានរកឃើញ</p>
                        {customerInfo.locationName && (
                          <p className="text-xs text-green-700 break-words">
                            <strong>ទីតាំងលម្អិត:</strong> {customerInfo.locationName}
                          </p>
                        )}
                        {customerInfo.coordinates && (
                          <p className="text-xs text-green-700 font-mono break-all">
                            <strong>GPS:</strong> {customerInfo.coordinates}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="border-t p-4 space-y-3">
                <button
                  onClick={handleCheckout}
                  disabled={!isCustomerInfoValid()}
                  className={`w-full py-3 sm:py-4 rounded-lg font-semibold transition-colors font-khmer text-base sm:text-lg min-h-[48px] ${
                    isCustomerInfoValid()
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  បញ្ជាទិញឥឡូវនេះ
                </button>
                <button
                  onClick={handleBackToCart}
                  className="w-full bg-gray-300 text-gray-700 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-400 transition-colors font-khmer text-sm sm:text-base min-h-[44px]"
                >
                  ត្រលប់ទៅកន្ត្រក
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}