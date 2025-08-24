"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Swal from "sweetalert2"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    telegram: "",
    address: "",
    city: "",
    deliveryMethod: "",
    specialRequests: "",
    locationName: "", // Added detailed location name field
    coordinates: "", // Added coordinates field
  })
  const [isDetectingLocation, setIsDetectingLocation] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isFormValid, setIsFormValid] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "សូមបញ្ចូលឈ្មោះរបស់អ្នក។"
    if (!formData.phone.trim()) {
      newErrors.phone = "សូមបញ្ចូលលេខទូរស័ព្ទ។"
    } else if (!/^\+?855|0\d{8,9}$/.test(formData.phone)) {
      newErrors.phone = "លេខទូរស័ព្ទ តម្រូវឱ្យមាន ៩ ទៅ ១០ ខ្ទង់ ឬចាប់ផ្តើមដោយ +855។"
    }
    if (!formData.telegram.trim()) newErrors.telegram = "សូមបញ្ចូល Telegram Username។"
    if (!formData.city.trim()) newErrors.city = "សូមបញ្ចូលខេត្ត/ក្រុង/ខណ្ឌ។"
    if (!formData.deliveryMethod) newErrors.deliveryMethod = "សូមជ្រើសរើសវិធីចែកចាយ។"
    setErrors(newErrors)
    setIsFormValid(Object.keys(newErrors).length === 0)
  }

  useEffect(() => {
    validateForm()
  }, [formData])

  const detectLocation = () => {
    setIsDetectingLocation(true)

    if (!navigator.geolocation) {
      setFormData((prev) => ({ ...prev, address: "Geolocation not supported. Please enter your address manually." }))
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

          if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`)
          }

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

            setFormData((prev) => ({
              ...prev,
              address: result.formatted || coordinates,
              city: components.city || components.town || components.state || prev.city,
              coordinates: coordinates, // Store coordinates
              locationName: detailedLocationName, // Store detailed location name
            }))
          } else {
            setFormData((prev) => ({
              ...prev,
              address: `Unable to fetch address. Coordinates: Lat ${latitude}, Lon ${longitude}`,
              coordinates: coordinates,
              locationName: `GPS: ${coordinates}`,
            }))
          }
        } catch (error) {
          console.error("Location detection error:", error)
          const { latitude, longitude } = position.coords
          const coordinates = `${latitude}, ${longitude}`
          setFormData((prev) => ({
            ...prev,
            address: `Unable to fetch address. Coordinates: Lat ${latitude}, Lon ${longitude || "N/A"}`,
            coordinates: coordinates,
            locationName: `GPS: ${coordinates}`,
          }))
        }
        setIsDetectingLocation(false)
      },
      (error) => {
        console.error("Geolocation error:", error)

        let errorMessage = "មានបញ្ហាក្នុងការរកទីតាំង។ សូមបញ្ចូលអាសយដ្ឋានដោយដៃ។"

        if (error && error.code) {
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = "អ្នកបានបដិសេធការចូលប្រើទីតាំង។ សូមអនុញ្ញាតការចូលប្រើទីតាំងក្នុងកម្មវិធីរុករក។"
              break
            case error.POSITION_UNAVAILABLE:
              errorMessage = "ព័ត៌មានទីតាំងមិនអាចរកបាន។ សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិត។"
              break
            case error.TIMEOUT:
              errorMessage = "ការរកទីតាំងចំណាយពេលយូរពេក។ សូមព្យាយាមម្តងទៀត។"
              break
            default:
              errorMessage = "មានបញ្ហាក្នុងការរកទីតាំង។ សូមបញ្ចូលអាសយដ្ឋានដោយដៃ។"
          }
        } else if (!error || Object.keys(error).length === 0) {
          // Handle empty error object
          errorMessage = "មិនអាចចូលប្រើសេវាកម្មទីតាំងបាន។ សូមពិនិត្យការកំណត់កម្មវិធីរុករក។"
        }

        setFormData((prev) => ({ ...prev, address: errorMessage }))
        setIsDetectingLocation(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 15000, // Increased timeout for better accuracy
        maximumAge: 30000, // Reduced cache time for fresher location
      },
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const message = `
🆕 ការទាក់ទងថ្មី - ទឹកបរិសុទ្ធ ហេង ហេង ព្រីមៀមវ៉ធ័រ

👤 ព័ត៌មានអតិថិជន:
• ឈ្មោះ: ${formData.name || "មិនបានបញ្ជាក់"}
• លេខទូរស័ព្ទ: ${formData.phone || "មិនបានបញ្ជាក់"}
• Telegram: ${formData.telegram || "មិនបានបញ្ជាក់"}

📍 ព័ត៌មានទីតាំងលម្អិត:
• អាសយដ្ឋាន: ${formData.address || "មិនបានបញ្ជាក់"}
• ទីក្រុង: ${formData.city || "មិនបានបញ្ជាក់"}${formData.locationName ? `\n• ទីតាំងពិសេស: ${formData.locationName}` : ""}${formData.coordinates ? `\n• GPS: ${formData.coordinates}` : ""}

🚚 ការបញ្ជាទិញ:
• វិធីសាស្ត្រចែកចាយ: ${formData.deliveryMethod || "មិនបានបញ្ជាក់"}
• សំណើពិសេស: ${formData.specialRequests || "គ្មាន"}

⏰ ពេលវេលា: ${new Date().toLocaleString("km-KH")}
    `

    const botToken = "8345039578:AAEIrg0j2iBUFxk1vROAJ7EZi0aLtJ8Qy_0"
    const chatId = "1370528680"

    try {
      console.log("[v0] Starting contact form submission...")
      console.log("[v0] Bot Token:", botToken.substring(0, 10) + "...")
      console.log("[v0] Chat ID:", chatId)
      console.log("[v0] Form data:", formData)
      console.log("[v0] Message length:", message.length)

      if (formData.coordinates) {
        try {
          const [lat, lng] = formData.coordinates.split(", ")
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
        } catch (error) {
          console.log("[v0] Error sending location:", error)
        }
      }

      const telegramResponse = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      })

      console.log("[v0] Contact form Telegram API response status:", telegramResponse.status)
      console.log("[v0] Contact form Telegram API response ok:", telegramResponse.ok)

      if (telegramResponse.ok) {
        const responseData = await telegramResponse.json()
        console.log("[v0] Contact form Telegram API success response:", responseData)

        await Swal.fire({
          icon: "success",
          title: "សារបានផ្ញើដោយជោគជ័យ!",
          html: `
            <div class="text-left">
              <p class="mb-2">✅ សារបស់អ្នកត្រូវបានផ្ញើទៅកាន់ក្រុមការងាររបស់យើងដោយជោគជ័យ!</p>
              ${formData.locationName ? `<p class="mb-2">📍 ទីតាំងលម្អិត: ${formData.locationName}</p>` : ""}
              ${formData.coordinates ? `<p class="mb-2">🗺️ ទីតាំង GPS បានផ្ញើរួចរាល់</p>` : ""}
              <p class="mb-2">📞 យើងនឹងទាក់ទងអ្នកក្នុងពេលឆាប់ៗនេះ។</p>
              <p class="mb-0">🙏 សូមអរគុណសម្រាប់ការជឿទុកចិត្ត!</p>
            </div>
          `,
          confirmButtonText: "យល់ព្រម",
          confirmButtonColor: "#10B981",
          timer: 4000,
          timerProgressBar: true,
        })

        setFormData({
          name: "",
          phone: "",
          telegram: "",
          address: "",
          city: "",
          deliveryMethod: "",
          specialRequests: "",
          locationName: "", // Reset location name
          coordinates: "", // Reset coordinates
        })
      } else {
        const errorData = await telegramResponse.json()
        console.error("[v0] Contact form Telegram API error:", errorData)
        throw new Error(`Telegram API error: ${errorData.description || "Unknown error"}`)
      }
    } catch (error) {
      console.error("[v0] Contact form error:", error)

      Swal.fire({
        icon: "error",
        title: "បញ្ហាក្នុងការផ្ញើសារ",
        html: `
          <div class="text-left">
            <p class="mb-2">❌ មានបញ្ហាក្នុងការផ្ញើសារ។</p>
            <p class="mb-2">🔧 សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិត និងព្យាយាមម្តងទៀត។</p>
            <p class="mb-0">📞 ឬទាក់ទងយើងតាមរយៈទូរស័ព្ទ:0972021149</p>
          </div>
        `,
        confirmButtonText: "យល់ព្រម",
        confirmButtonColor: "#EF4444",
      })
    }
  }

  return (
    <section id="contact" className="py-12 sm:py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800 font-khmer">
            ទំនាក់ទំនងជាមួយយើង
          </h2>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 sm:p-6">
              <h3 className="text-white text-lg sm:text-xl font-semibold font-khmer">បំពេញព័ត៌មានសម្រាប់ការបញ្ជាទិញ</h3>
            </div>

            <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-6">
              {/* Customer Information */}
              <div className="space-y-4">
                <h4 className="text-base sm:text-lg font-semibold text-gray-800 font-khmer flex items-center">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-2">
                    👤
                  </span>
                  ព័ត៌មានអតិថិជន
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">ឈ្មោះ *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-3 sm:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="បញ្ចូលឈ្មោះរបស់អ្នក"
                      required
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">លេខទូរស័ព្ទ *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full px-3 sm:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base ${
                        errors.phone ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="+855012345678"
                      required
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">Telegram Username *</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      name="telegram"
                      value={formData.telegram}
                      onChange={handleInputChange}
                      className={`flex-1 px-3 sm:px-4 py-3 border rounded-lg sm:rounded-l-lg sm:rounded-r-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base ${
                        errors.telegram ? "border-red-500" : "border-gray-300"
                      }`}
                      placeholder="username"
                      required
                    />
                    <button
                      type="button"
                      className="bg-blue-500 text-white px-4 py-3 rounded-lg sm:rounded-l-none sm:rounded-r-lg hover:bg-blue-600 transition-colors font-khmer min-h-[48px]"
                    >
                      ពិនិត្យ
                    </button>
                    {errors.telegram && <p className="text-red-500 text-sm mt-1">{errors.telegram}</p>}
                  </div>
                </div>
              </div>

              {/* Location Information */}
              <div className="space-y-4">
                <h4 className="text-base sm:text-lg font-semibold text-gray-800 font-khmer flex items-center">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-2">
                    📍
                  </span>
                  កំណត់ទីតាំង
                </h4>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">អាសយដ្ឋានលម្អិត</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="flex-1 px-3 sm:px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                      placeholder="បញ្ចូលអាសយដ្ឋានរបស់អ្នក"
                    />
                    <button
                      type="button"
                      onClick={detectLocation}
                      disabled={isDetectingLocation}
                      className="bg-green-500 text-white px-3 sm:px-4 py-3 rounded-lg hover:bg-green-600 transition-colors font-khmer disabled:opacity-50 text-sm sm:text-base whitespace-nowrap min-h-[48px]"
                    >
                      {isDetectingLocation ? "កំពុងស្វែងរក..." : "រកទីតាំងស្វ័យប្រវត្តិ"}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">ខេត្ត/ក្រុង/ខណ្ឌ *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full px-3 sm:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base ${
                      errors.city ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="ភ្នំពេញ/បាត់ដំបង/សៀមរាប"
                    required
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>

                {(formData.coordinates || formData.locationName) && (
                  <div className="bg-green-50 p-3 rounded-lg space-y-2">
                    <p className="text-sm text-green-800 font-khmer">📍 ទីតាំងបានរកឃើញ</p>
                    {formData.locationName && (
                      <p className="text-xs text-green-700 break-words">
                        <strong>ទីតាំងលម្អិត:</strong> {formData.locationName}
                      </p>
                    )}
                    {formData.coordinates && (
                      <p className="text-xs text-green-700 font-mono break-all">
                        <strong>GPS:</strong> {formData.coordinates}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Order Information */}
              <div className="space-y-4">
                <h4 className="text-base sm:text-lg font-semibold text-gray-800 font-khmer flex items-center">
                  <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm mr-2">
                    📦
                  </span>
                  កំណត់បញ្ជាទិញ
                </h4>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">វិធីសាស្ត្រចែកចាយ *</label>
                  <select
                    name="deliveryMethod"
                    value={formData.deliveryMethod}
                    onChange={handleInputChange}
                    className={`w-full px-3 sm:px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-khmer text-base ${
                      errors.deliveryMethod ? "border-red-500" : "border-gray-300"
                    }`}
                    required
                  >
                    <option value="">ជ្រើសរើសវិធីចែកចាយ</option>
                    <option value="ចែកចាយដល់ផ្ទះ">ចែកចាយដល់ផ្ទះ</option>
                    <option value="មកយកនៅហាង">មកយកនៅហាង</option>
                  </select>
                  {errors.deliveryMethod && <p className="text-red-500 text-sm mt-1">{errors.deliveryMethod}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 font-khmer">សំណើពិសេស</label>
                  <textarea
                    name="specialRequests"
                    value={formData.specialRequests}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 sm:px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                    placeholder="សូមបញ្ជាក់ពីសំណើពិសេសណាមួយ..."
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button
                  type="button"
                  className="flex-1 bg-gray-300 text-gray-700 py-3 sm:py-4 rounded-lg font-semibold hover:bg-gray-400 transition-colors font-khmer text-base min-h-[48px]"
                  onClick={() =>
                    setFormData({
                      name: "",
                      phone: "",
                      telegram: "",
                      address: "",
                      city: "",
                      deliveryMethod: "",
                      specialRequests: "",
                      locationName: "", // Reset location name
                      coordinates: "", // Reset coordinates
                    })
                  }
                >
                  បោះបង់
                </button>
                <button
                  type="submit"
                  disabled={!isFormValid}
                  className={`flex-1 bg-green-600 text-white py-3 sm:py-4 rounded-lg font-semibold transition-colors font-khmer text-base min-h-[48px] ${
                    !isFormValid ? "opacity-50 cursor-not-allowed" : "hover:bg-green-700"
                  }`}
                >
                  ផ្ញើសារ
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
