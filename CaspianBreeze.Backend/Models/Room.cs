using System.ComponentModel.DataAnnotations;

namespace CaspianBreeze.Backend.Models
{
    public class Room
    {
        [Key]
        [MaxLength(50)]
        public string Id { get; set; } = string.Empty; // e.g., "sultan-penthouse"

        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        public decimal PricePerNight { get; set; }

        public int MaxOccupancy { get; set; }

        public double Rating { get; set; }

        [Required]
        public string Description { get; set; } = string.Empty;

        [MaxLength(250)]
        public string ImageUrl { get; set; } = string.Empty;
    }
}
