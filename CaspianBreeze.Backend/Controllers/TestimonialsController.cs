using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Data;
using CaspianBreeze.Backend.Models;

namespace CaspianBreeze.Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TestimonialsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TestimonialsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/testimonials
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Testimonial>>> GetTestimonials()
        {
            return await _context.Testimonials.ToListAsync();
        }

        // POST: api/testimonials
        [HttpPost]
        public async Task<ActionResult<Testimonial>> CreateTestimonial([FromBody] Testimonial testimonial)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (testimonial.Rating < 1 || testimonial.Rating > 5)
            {
                return BadRequest(new { message = "Reyting 1 ilə 5 ulduz arasında olmalıdır." });
            }

            testimonial.Id = Guid.NewGuid();
            testimonial.CreatedAt = DateTime.UtcNow;
            
            // Set friendly date if empty
            if (string.IsNullOrEmpty(testimonial.Date))
            {
                testimonial.Date = DateTime.Now.ToString("MMMM yyyy");
            }

            _context.Testimonials.Add(testimonial);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Zərif rəyiniz qeydə alındı və reytinqlər yeniləndi!", data = testimonial });
        }

        // DELETE: api/testimonials/{id} (Admin Only)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTestimonial(Guid id)
        {
            var testimonial = await _context.Testimonials.FindAsync(id);
            if (testimonial == null)
            {
                return NotFound(new { message = "Silinmək istənən rəy tapılmadı." });
            }

            _context.Testimonials.Remove(testimonial);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Rəy sistemdən uğurla silindi." });
        }
    }
}
