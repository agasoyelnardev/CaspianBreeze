using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Data;
using CaspianBreeze.Backend.Models;
using System.Diagnostics;

namespace CaspianBreeze.Backend.Controllers
{
    public class HomeController : Controller
    {
        private readonly ApplicationDbContext _context;

        public HomeController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: / (Beautiful Landing Page)
        public async Task<IActionResult> Index()
        {
            // Get all rooms from DB (originally seeded in DbContext)
            var rooms = await _context.Rooms.ToListAsync();

            // Get top verified testimonials from DB
            var reviews = await _context.Testimonials.OrderByDescending(t => t.CreatedAt).Take(6).ToListAsync();

            ViewBag.Rooms = rooms;
            ViewBag.Testimonials = reviews;

            // Seed an Admin user if none exists so users can log in easily
            await SeedDefaultAdminAsync();

            return View();
        }

        // POST: /Home/SubmitInquiry (Contact form submit on Index)
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SubmitInquiry(ContactInquiry inquiry)
        {
            if (ModelState.IsValid)
            {
                inquiry.Id = Guid.NewGuid();
                inquiry.CreatedAt = DateTime.UtcNow;

                _context.ContactInquiries.Add(inquiry);
                await _context.SaveChangesAsync();

                TempData["SuccessMessage"] = "Məktubunuz uğurla göndərildi! Konsyerj xidmətimiz tezliklə sizinlə əlaqə saxlayacaq.";
                return RedirectToAction(nameof(Index), "Home");
            }

            TempData["ErrorMessage"] = "Zəhmət olmasa formun düzgün doldurulduğundan əmin olun.";
            return RedirectToAction(nameof(Index));
        }

        private async Task SeedDefaultAdminAsync()
        {
            // Auto seeder for a demo admin user to log in instantly
            var hasAdmin = await _context.Users.AnyAsync(u => u.Role == "Admin" || u.Email == "admin@caspianbreeze.az");
            if (!hasAdmin)
            {
                using (var sha256 = System.Security.Cryptography.SHA256.Create())
                {
                    var bytes = sha256.ComputeHash(System.Text.Encoding.UTF8.GetBytes("admin123"));
                    var builder = new System.Text.StringBuilder();
                    foreach (var b in bytes) builder.Append(b.ToString("x2"));
                    
                    var defaultAdmin = new User
                    {
                        FullName = "Otel Baş Meneceri",
                        Email = "admin@caspianbreeze.az",
                        PasswordHash = builder.ToString(),
                        Phone = "+994 50 123 45 67",
                        Role = "Admin"
                    };

                    _context.Users.Add(defaultAdmin);
                    await _context.SaveChangesAsync();
                }
            }
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View();
        }
    }
}
