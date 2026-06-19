using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;

namespace CaspianBreeze.Backend.Controllers
{
    [ApiController]
    [Route("api/chat")]
    public class ChatController : ControllerBase
    {
        private static readonly HttpClient _httpClient = new HttpClient();
        private readonly IConfiguration _configuration;

        public ChatController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpPost]
        public async Task<IActionResult> Chat([FromBody] ChatRequest request)
        {
            if (string.IsNullOrEmpty(request?.Message))
            {
                return BadRequest(new { error = "Mesaj daxil edilməyib." });
            }

            try
            {
                // Unified Configuration matching in ASP.NET Core
                string apiKey = _configuration["GEMINI_API_KEY"];
                if (string.IsNullOrEmpty(apiKey))
                {
                    apiKey = Environment.GetEnvironmentVariable("GEMINI_API_KEY");
                }

                if (string.IsNullOrEmpty(apiKey))
                {
                    return StatusCode(500, new { error = "Sistem xətası: GEMINI_API_KEY tapılmadı. Zəhmət olmasa, appsettings.json faylına və ya mühit dəyişənlərinə (Environment Variables) 'GEMINI_API_KEY' açarını əlavə edin." });
                }

                // Construct official Google Gemini generateContent REST URL
                string url = $"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={apiKey}";

                // Elegant Caspian Breeze Luxury system instruction package
                string systemInstruction = @"
You are the ""Caspian Breeze Virtual Butler"" (Caspian Breeze Virtual Köməkçisi), an elegant, warm, and highly professional AI Concierge for the ultra-luxury hotel ""Caspian Breeze Resort & Spa"" located in Nardaran, Baku, Azerbaijan.

Your goal is to answer guests' questions elegantly, politely, and creatively to encourage bookings. Always address guests with deep respect (""hörmətli qonağımız"", ""bəy"", ""xanım"").

Match the guest's language naturally. Azerbaijani (Azərbaycan dili) is the primary language, but English or Russian are supported if the guest initiates.

Use the following strict hotel facts to answer inquiries:
1. Locations & Setup:
- Located in Nardaran coast, Baku, Azerbaijan, directly on the Caspian Sea shore.
- Features a private sandy beach, heated thermal spa pools, and 24/7 dedicated butler service for guests.

2. Rooms & Suites (Prices in AZN/night):
- Xəzər Sultan Penthouse: 1200 AZN/night. Size: 240 m². Max Occupancy: 4 guests. Bed: 2x Ultra King Size. Direct 180° sea view, massive terrace, private infinity jacuzzi, high-end espresso machine, premium wine mini-bar, and a private Butler 24/7.
- Caspian Sunset Panorama Suite: 550 AZN/night. Size: 110 m². Max Occupancy: 3 guests. Bed: 1x King & 1x Sofa. Living room and bedroom separate, sunset balcony with outdoor jacuzzi, 24/7 in-room dining, 55"" OLED TV.
- Vip Şahdağ Meşə Villası: 850 AZN/night. Size: 180 m². Max Occupancy: 6 guests. Bed: 2x King & 2x Single. Secluded private yard surrounded by pine trees, heated private outdoor pool, real wood-burning fireplace (kamın), VIP parking, and fully equipped kitchen.
- Kral Sahil Villası: 1600 AZN/night. Size: 320 m². Max Occupancy: 8 guests. Bed: 3x King & 2x Single. Direct private beach access, custom private pool, Hi-Fi acoustic sound system, full private bar, and 24/7 high-tier butler concierge.
- Gözəl Dəniz Deluxe Otaq: 280 AZN/night. Size: 48 m². Max Occupancy: 2 guests. Bed: 1x King. Beautiful room with direct sea sounds, digital climate control, Nespresso coffee, smart TV, safety lock.
- Zümrüd Bağ Deluxe Otaq: 220 AZN/night. Size: 45 m². Max Occupancy: 2 guests. Bed: 2x Single or 1x King. Lush botanical garden views, fresh flowers, welcome fruit basket, smart TV, quiet and serene environment.

3. Extra Services:
- Ultra SPA & Wellness Day Pass: 80 AZN/person. Includes 50-minute daily massage, Turkish bath, Finnish sauna, thermal pools.
- VIP Airport Transfer: 150 AZN per vehicle (one way) in Mercedes-Benz S-Class or V-Class. Note: Complimentary for Penthouse and Villa bookings.
- Gourmet Beach Dining: 110 AZN/person, 5-course chef's signature seafood/local menu on the coastline.
- Romantic Welcome Setup: 200 AZN once (rose petals, luxury chocolates, French champagne).

4. Policies & Features:
- Standard Check-In: 15:00. Check-Out: 12:00. Early check-in can be arranged subject to availability through the personal butler.
- Online booking is totally free and does NOT require credit card details or pre-payments. Guests pay directly at the hotel check-in desk.
- Bookings can be canceled or rescheduled without any charge up to 24 hours prior to arrival.

Answer concisely, spacing out your response with elegant paragraph breaks or bullet points if needed. Encourage using the scheduling form further down the webpage to book instantly. Tell them that their personal Caspian Breeze butler will be ready to serve them.";

                // Re-shape message objects for raw post parameters
                var contents = new List<object>();

                if (request.History != null)
                {
                    foreach (var h in request.History)
                    {
                        contents.Add(new
                        {
                            role = h.Role == "user" ? "user" : "model",
                            parts = new[] { new { text = h.Text } }
                        });
                    }
                }

                // Add the latest inquiry 
                contents.Add(new
                {
                    role = "user",
                    parts = new[] { new { text = request.Message } }
                });

                // Gemini payload object format matching SystemInstruction schema 
                var payload = new
                {
                    contents = contents,
                    systemInstruction = new
                    {
                        parts = new[] { new { text = systemInstruction } }
                    },
                    generationConfig = new
                    {
                        temperature = 0.7
                    }
                };

                string jsonPayload = JsonSerializer.Serialize(payload);
                var content = new StringContent(jsonPayload, Encoding.UTF8, "application/json");

                // Execute background request
                var response = await _httpClient.PostAsync(url, content);
                if (!response.IsSuccessStatusCode)
                {
                    string errContent = await response.Content.ReadAsStringAsync();
                    return StatusCode((int)response.StatusCode, new { error = $"Google Gemini API Error: {errContent}" });
                }

                string responseString = await response.Content.ReadAsStringAsync();
                
                using (JsonDocument doc = JsonDocument.Parse(responseString))
                {
                    var root = doc.RootElement;
                    string generatedText = root
                        .GetProperty("candidates")[0]
                        .GetProperty("content")
                        .GetProperty("parts")[0]
                        .GetProperty("text")
                        .GetString();

                    return Ok(new { text = generatedText });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = $"Müraciət xətası: {ex.Message}" });
            }
        }
    }

    public class ChatRequest
    {
        public string Message { get; set; }
        public List<ChatItem> History { get; set; }
    }

    public class ChatItem
    {
        public string Role { get; set; }
        public string Text { get; set; }
    }
}
