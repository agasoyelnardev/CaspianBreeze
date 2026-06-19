using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Data;
using CaspianBreeze.Backend.Models;

namespace CaspianBreeze.Backend.Controllers
{
    public class BookingsController : Controller
    {
        private readonly ApplicationDbContext _context;

        public BookingsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: /Bookings/Create
        [HttpGet]
        public async Task<IActionResult> Create(string? roomId)
        {
            var rooms = await _context.Rooms.ToListAsync();
            ViewBag.Rooms = rooms;
            ViewBag.SelectedRoomId = roomId;

            // Pre-populate default model dates
            var model = new Booking
            {
                CheckIn = DateTime.Today.AddDays(1),
                CheckOut = DateTime.Today.AddDays(3),
                GuestsCount = 2
            };

            // Pre-populate if logged in
            if (User.Identity?.IsAuthenticated == true)
            {
                model.GuestFullName = User.Identity.Name ?? "";
                model.GuestEmail = User.FindFirst(System.Security.Claims.ClaimTypes.Email)?.Value ?? "";
            }

            return View(model);
        }

        // POST: /Bookings/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(Booking booking)
        {
            var rooms = await _context.Rooms.ToListAsync();
            ViewBag.Rooms = rooms;

            if (!ModelState.IsValid)
            {
                return View(booking);
            }

            var chosenRoom = await _context.Rooms.FindAsync(booking.RoomId);
            if (chosenRoom == null)
            {
                ModelState.AddModelError("RoomId", "Seçilmiş otaq xidmət növü tapılmadı.");
                return View(booking);
            }

            if (booking.CheckIn < DateTime.Today)
            {
                ModelState.AddModelError("CheckIn", "Giriş tarixi keçmiş gün ola bilməz.");
                return View(booking);
            }

            if (booking.CheckOut <= booking.CheckIn)
            {
                ModelState.AddModelError("CheckOut", "Çıxış tarixi giriş tarixindən sonra olmalıdır.");
                return View(booking);
            }

            if (booking.GuestsCount > chosenRoom.MaxOccupancy)
            {
                ModelState.AddModelError("GuestsCount", $"Maksimum tutum bu otaq növü üçün {chosenRoom.MaxOccupancy} nəfərdir.");
                return View(booking);
            }

            // Nights duration calculation
            int nights = (booking.CheckOut.Date - booking.CheckIn.Date).Days;
            if (nights <= 0) nights = 1;

            // Calculation of the total prices
            booking.TotalPrice = chosenRoom.PricePerNight * nights;

            // Extra model configurations
            booking.Id = Guid.NewGuid();
            booking.CreatedAt = DateTime.UtcNow;
            booking.IsConfirmed = false;
            booking.PaymentStatus = "Pending";

            _context.Bookings.Add(booking);
            await _context.SaveChangesAsync();

            TempData["SuccessMessage"] = "Rezervasiyanız uğurla qeydə alındı! Ön ödənişsiz kəşfiyyatınız təsdiq gözləyir.";
            return RedirectToAction("BookingSuccess", new { id = booking.Id });
        }

        // GET: /Bookings/BookingSuccess/{id}
        [HttpGet]
        public async Task<IActionResult> BookingSuccess(Guid id)
        {
            var booking = await _context.Bookings.Include(b => b.Room).FirstOrDefaultAsync(b => b.Id == id);
            if (booking == null)
            {
                return RedirectToAction("Index", "Home");
            }
            return View(booking);
        }
    }
}
