using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Models;

namespace CaspianBreeze.Backend.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users => Set<User>();
        public DbSet<Room> Rooms => Set<Room>();
        public DbSet<Booking> Bookings => Set<Booking>();
        public DbSet<Testimonial> Testimonials => Set<Testimonial>();
        public DbSet<ContactInquiry> ContactInquiries => Set<ContactInquiry>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure relationships if needed
            modelBuilder.Entity<Booking>()
                .HasOne(b => b.Room)
                .WithMany()
                .HasForeignKey(b => b.RoomId)
                .OnDelete(DeleteBehavior.Restrict);

            // Seed premium room categories matching the frontend
            modelBuilder.Entity<Room>().HasData(
                new Room
                {
                    Id = "sultan-penthouse",
                    Name = "Xəzər Sultan Penthouse",
                    PricePerNight = 1200,
                    MaxOccupancy = 6,
                    Rating = 4.9,
                    Description = "Zərif mebellər, xüsusi terras, bənzərsiz dəniz mənzərəsi, panorama pəncərələr və şəxsi konsyerj xidməti.",
                    ImageUrl = "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80"
                },
                new Room
                {
                    Id = "sunset-suite",
                    Name = "Caspian Sunset Panorama Suite",
                    PricePerNight = 480,
                    MaxOccupancy = 4,
                    Rating = 4.8,
                    Description = "Dənizin üzərinə asılan eyvan, səs izolyasiyalı qonaq otağı və heyranedici günbatımı panoramsı.",
                    ImageUrl = "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80"
                },
                new Room
                {
                    Id = "forest-villa",
                    Name = "Vip Şahdağ Meşə Villası",
                    PricePerNight = 1500,
                    MaxOccupancy = 8,
                    Rating = 4.9,
                    Description = "Şam meşəliyinin daxilində yerləşən 2 mərtəbəli villa, qızdırılan açıq hovuz, mini-kinoteatr və xüsusi fin saunası.",
                    ImageUrl = "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
                },
                new Room
                {
                    Id = "royal-villa",
                    Name = "Kral Sahil Villası",
                    PricePerNight = 2500,
                    MaxOccupancy = 10,
                    Rating = 5.0,
                    Description = "Xüsusi sahilyanı qumsal zona, 5 master-yataq otağı, şəxsi dəniz estakadası, aşpaz və təhlükəsizlik.",
                    ImageUrl = "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80"
                },
                new Room
                {
                    Id = "deluxe-room",
                    Name = "Gözəl Dəniz Deluxe Otaq",
                    PricePerNight = 220,
                    MaxOccupancy = 2,
                    Rating = 4.7,
                    Description = "Modern interyer, ortopedik lüks çarpayı, yağış duşu və təravətli dəniz havasına açılan böyük eyvan.",
                    ImageUrl = "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80"
                }
            );
        }
    }
}
