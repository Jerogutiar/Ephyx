using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Ephyx.Domain.Entities;

namespace Ephyx.Infrastructure.Data;

public class AppDbContext : IdentityDbContext<ApplicationUser>
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Course> Courses { get; set; } = null!;
    public DbSet<Lesson> Lessons { get; set; } = null!;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Course configuration
        modelBuilder.Entity<Course>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            entity.Property(e => e.Status).HasConversion<int>();
            
            // Global filter for soft delete
            entity.HasQueryFilter(e => !e.IsDeleted);

            // One-to-many relationship with Lesson
            entity.HasMany(e => e.Lessons)
                  .WithOne(e => e.Course)
                  .HasForeignKey(e => e.CourseId)
                  .OnDelete(DeleteBehavior.Cascade);
        });

        // Lesson configuration
        modelBuilder.Entity<Lesson>(entity =>
        {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Title).IsRequired().HasMaxLength(200);
            
            // Global filter for soft delete
            entity.HasQueryFilter(e => !e.IsDeleted);

            // Index for unique Order per Course (only for non-deleted lessons)
            entity.HasIndex(e => new { e.CourseId, e.Order })
                  .IsUnique()
                  .HasFilter("\"IsDeleted\" = false");
        });
    }
}
