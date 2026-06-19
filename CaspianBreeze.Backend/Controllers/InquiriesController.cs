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
    public class InquiriesController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public InquiriesController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/inquiries (Admin view)
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ContactInquiry>>> GetInquiries()
        {
            return await _context.ContactInquiries.ToListAsync();
        }

        // POST: api/inquiries (Public customer submit)
        [HttpPost]
        public async Task<ActionResult<ContactInquiry>> CreateInquiry([FromBody] ContactInquiry inquiry)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            inquiry.Id = Guid.NewGuid();
            inquiry.CreatedAt = DateTime.UtcNow;

            _context.ContactInquiries.Add(inquiry);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Müraciətiniz qeydə alındı. Konsyerj komandamız tezliklə sizinlə əlaqə saxlayacaq!", data = inquiry });
        }

        // DELETE: api/inquiries/{id} (Admin close support ticket)
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteInquiry(Guid id)
        {
            var inquiry = await _context.ContactInquiries.FindAsync(id);
            if (inquiry == null)
            {
                return NotFound(new { message = "Müraciət tapılmadı." });
            }

            _context.ContactInquiries.Remove(inquiry);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Müraciət uğurla silindi/bağlanıldı." });
        }
    }
}
