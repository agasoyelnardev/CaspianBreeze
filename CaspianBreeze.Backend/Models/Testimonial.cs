using System;
using System.ComponentModel.DataAnnotations;

namespace CaspianBreeze.Backend.Models
{
    public class Testimonial
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(100)]
        public string RoomCategory { get; set; } = string.Empty;

        [Required]
        public int Rating { get; set; } // 1 to 5

        [Required]
        [MaxLength(1500)]
        public string Comment { get; set; } = string.Empty;

        [MaxLength(50)]
        public string Date { get; set; } = string.Empty; // e.g. "June 2026" or "17 Iyun 2026"

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
