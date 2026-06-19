using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Data;
using CaspianBreeze.Backend.Models;
using Microsoft.AspNetCore.Authorization;

namespace CaspianBreeze.Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RoomsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public RoomsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/rooms
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Room>>> GetRooms()
        {
            return await _context.Rooms.ToListAsync();
        }

        // GET: api/rooms/sultan-penthouse
        [HttpGet("{id}")]
        public async Task<ActionResult<Room>> GetRoom(string id)
        {
            var room = await _context.Rooms.FindAsync(id);

            if (room == null)
            {
                return NotFound(new { message = "Otaq tapılmadı." });
            }

            return room;
        }

        // POST: api/rooms (Admin Only)
        // [Authorize(Roles = "Admin")] (Unlock when JWT is fully set up in your frontend client!)
        [HttpPost]
        public async Task<ActionResult<Room>> CreateRoom([FromBody] Room room)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            if (await _context.Rooms.AnyAsync(r => r.Id == room.Id))
            {
                return BadRequest(new { message = "Bu ID tərkibində otaq artıq mövcuddur." });
            }

            _context.Rooms.Add(room);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetRoom), new { id = room.Id }, room);
        }

        // PUT: api/rooms/sultan-penthouse (Admin Only)
        // [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRoom(string id, [FromBody] Room room)
        {
            if (id != room.Id)
            {
                return BadRequest(new { message = "Otaq ID koordinatları uyğun gəlmir." });
            }

            _context.Entry(room).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _context.Rooms.AnyAsync(r => r.Id == id))
                {
                    return NotFound(new { message = "Yenilənmək istənən otaq tapılmadı." });
                }
                throw;
            }

            return Ok(new { message = "Otaq uğurla yeniləndi.", data = room });
        }

        // DELETE: api/rooms/sultan-penthouse (Admin Only)
        // [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRoom(string id)
        {
            var room = await _context.Rooms.FindAsync(id);
            if (room == null)
            {
                return NotFound(new { message = "Silinmək istənən otaq tapılmadı." });
            }

            _context.Rooms.Remove(room);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Otaq verilənlər bazasından uğurla silindi." });
        }
    }
}
