using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Data;
using CaspianBreeze.Backend.Models;
using System.Security.Claims;

namespace CaspianBreeze.Backend.Controllers
{
    [Authorize(Roles = "Admin")]
    public class AdminController : Controller
    {
        private readonly ApplicationDbContext _context;

        public AdminController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: /Admin (Admin Dashboard panel overview stats)
        public async Task<IActionResult> Index()
        {
            var totalBookings = await _context.Bookings.CountAsync();
            var confirmedBookings = await _context.Bookings.CountAsync(b => b.IsConfirmed);
            var pendingBookings = await _context.Bookings.CountAsync(b => !b.IsConfirmed);
            var totalEarned = await _context.Bookings.Where(b => b.IsConfirmed).SumAsync(b => b.TotalPrice);
            var activeRoomsCount = await _context.Rooms.CountAsync();
            var testimoniesCount = await _context.Testimonials.CountAsync();
            var pendingInquiries = await _context.ContactInquiries.CountAsync();

            ViewBag.TotalBookings = totalBookings;
            ViewBag.ConfirmedBookings = confirmedBookings;
            ViewBag.PendingBookings = pendingBookings;
            ViewBag.TotalEarned = totalEarned;
            ViewBag.ActiveRoomsCount = activeRoomsCount;
            ViewBag.TestimoniesCount = testimoniesCount;
            ViewBag.PendingInquiries = pendingInquiries;

            // Load last 5 bookings for summary view
            var recentBookings = await _context.Bookings
                .Include(b => b.Room)
                .OrderByDescending(b => b.CreatedAt)
                .Take(5)
                .ToListAsync();

            return View(recentBookings);
        }

        // ==========================================
        // 🏨 ROOMS MANAGEMENT (CRUD)
        // ==========================================

        // GET: /Admin/Rooms
        public async Task<IActionResult> Rooms()
        {
            var rooms = await _context.Rooms.ToListAsync();
            return View(rooms);
        }

        // GET: /Admin/CreateRoom
        [HttpGet]
        public IActionResult CreateRoom()
        {
            return View();
        }

        // POST: /Admin/CreateRoom
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> CreateRoom(Room room)
        {
            if (ModelState.IsValid)
            {
                if (await _context.Rooms.AnyAsync(r => r.Id == room.Id))
                {
                    ModelState.AddModelError("Id", "Bu ID kodlu otaq artıq verilənlər bazasında mövcuddur!");
                    return View(room);
                }

                _context.Rooms.Add(room);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Yeni premium otaq növü uğurla əlavə edildi!";
                return RedirectToAction(nameof(Rooms));
            }

            return View(room);
        }

        // GET: /Admin/EditRoom/{id}
        [HttpGet]
        public async Task<IActionResult> EditRoom(string id)
        {
            var room = await _context.Rooms.FindAsync(id);
            if (room == null)
            {
                return NotFound();
            }
            return View(room);
        }

        // POST: /Admin/EditRoom/{id}
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> EditRoom(string id, Room room)
        {
            if (id != room.Id)
            {
                return BadRequest();
            }

            if (ModelState.IsValid)
            {
                _context.Entry(room).State = EntityState.Modified;
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Otaq təfsilatları uğurla yeniləndi!";
                return RedirectToAction(nameof(Rooms));
            }

            return View(room);
        }

        // POST: /Admin/DeleteRoom/{id}
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteRoom(string id)
        {
            var room = await _context.Rooms.FindAsync(id);
            if (room == null)
            {
                return NotFound();
            }

            try
            {
                _context.Rooms.Remove(room);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Otaq uğurla bazadan silindi.";
            }
            catch (Exception)
            {
                TempData["ErrorMessage"] = "Bu otağ üzrə mövcud aktiv rezervasiyalar var. Otağı silmək mümkün olmadı.";
            }

            return RedirectToAction(nameof(Rooms));
        }


        // ==========================================
        // 📅 BOOKINGS MANAGEMENT (CRUD)
        // ==========================================

        // GET: /Admin/Bookings
        public async Task<IActionResult> Bookings()
        {
            var bookings = await _context.Bookings
                .Include(b => b.Room)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();
            return View(bookings);
        }

        // POST: /Admin/ConfirmBooking/{id}
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> ConfirmBooking(Guid id)
        {
            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();

            booking.IsConfirmed = true;
            booking.PaymentStatus = "Paid"; // Confirmed and completed

            await _context.SaveChangesAsync();
            TempData["SuccessMessage"] = "Rezervasiya statusu müsbət təsdiqləndi!";
            return RedirectToAction(nameof(Bookings));
        }

        // POST: /Admin/DeleteBooking/{id}
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteBooking(Guid id)
        {
            var booking = await _context.Bookings.FindAsync(id);
            if (booking == null) return NotFound();

            _context.Bookings.Remove(booking);
            await _context.SaveChangesAsync();

            TempData["SuccessMessage"] = "Rezervasiya məlumatı uğurla ləğv edildi.";
            return RedirectToAction(nameof(Bookings));
        }

        // ==========================================
        // 💬 TESTIMONIALS & INQUIRIES MANAGEMENT
        // ==========================================

        // GET: /Admin/Testimonials
        public async Task<IActionResult> Testimonials()
        {
            var list = await _context.Testimonials.OrderByDescending(t => t.CreatedAt).ToListAsync();
            return View(list);
        }

        // POST: /Admin/DeleteTestimonial/{id}
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteTestimonial(Guid id)
        {
            var review = await _context.Testimonials.FindAsync(id);
            if (review != null)
            {
                _context.Testimonials.Remove(review);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Müştəri rəyi silindi.";
            }
            return RedirectToAction(nameof(Testimonials));
        }

        // GET: /Admin/Inquiries
        public async Task<IActionResult> Inquiries()
        {
            var list = await _context.ContactInquiries.OrderByDescending(i => i.CreatedAt).ToListAsync();
            return View(list);
        }

        // POST: /Admin/DeleteInquiry/{id}
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteInquiry(Guid id)
        {
            var inquiry = await _context.ContactInquiries.FindAsync(id);
            if (inquiry != null)
            {
                _context.ContactInquiries.Remove(inquiry);
                await _context.SaveChangesAsync();
                TempData["SuccessMessage"] = "Müraciət silindi/bağlanıldı.";
            }
            return RedirectToAction(nameof(Inquiries));
        }
    }
}
