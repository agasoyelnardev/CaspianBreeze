using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using CaspianBreeze.Backend.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. DATABASE CONFIGURATION (Entity Framework - Supports both SQL Server & PostgreSQL)
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    if (connectionString != null && (connectionString.Contains("Host=") || connectionString.Contains("Port=")))
    {
        options.UseNpgsql(connectionString);
    }
    else
    {
        options.UseSqlServer(connectionString ?? "Server=(localdb)\\mssqllocaldb;Database=CaspianBreezeDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True;");
    }
});

// 2. COOKIE-BASED AUTHENTICATION (Standard MVC Login)
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.LoginPath = "/Auth/Login";
        options.LogoutPath = "/Auth/Logout";
        options.AccessDeniedPath = "/Auth/AccessDenied";
        options.ExpireTimeSpan = TimeSpan.FromDays(7);
    });

// 3. MVC WITH RAZOR RUNTIME COMPILATION (Enables quick UI debugging)
builder.Services.AddControllersWithViews()
    .AddRazorRuntimeCompilation();

var app = builder.Build();

// 4. PIPELINE CONFIGURATION
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Home/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();

// Enables loading of bootstrap, custom scripts, images, and visual styles from wwwroot
app.UseStaticFiles();

app.UseRouting();

app.UseAuthentication();
app.UseAuthorization();

// 5. MVC ROUTING (Supports standard views and direct admin panel CRUD links)
app.MapControllers();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

app.Run();
