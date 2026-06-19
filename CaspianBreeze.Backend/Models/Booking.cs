using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CaspianBreeze.Backend.Models
{
    public class Booking
    {
        [Key]
        public Guid Id { get; set; } = Guid.NewGuid();

        [Required]
        [ForeignKey("Room")]
        [MaxLength(50)]
        public string RoomId { get; set; } = string.Empty;

        public Room? Room { get; set; }

        [Required]
        [MaxLength(100)]
        public string GuestFullName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        [MaxLength(150)]
        public string GuestEmail { get; set; } = string.Empty;

        [Required]
        [MaxLength(30)]
        public string GuestPhone { get; set; } = string.Empty;

        [Required]
        public DateTime CheckIn { get; set; }

        [Required]
        public DateTime CheckOut { get; set; }

        [Required]
        public int GuestsCount { get; set; }

        [Required]
        public decimal TotalPrice { get; set; }

        [MaxLength(1000)]
        public string SpecialRequests { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public bool IsConfirmed { get; set; } = false;

        [MaxLength(50)]
        public string PaymentStatus { get; set; } = "Pending"; // Pending, Paid, Refunded
    }
}
