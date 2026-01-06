using Ephyx.Domain.Enums;

namespace Ephyx.Domain.Entities;

public class Course
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string? ImageUrl { get; set; }
    public string? Category { get; set; }
    public string? Instructor { get; set; }
    public string? Duration { get; set; }
    public string? Level { get; set; }
    public CourseStatus Status { get; set; } = CourseStatus.Draft;
    public bool IsDeleted { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public virtual ICollection<Lesson> Lessons { get; set; } = new List<Lesson>();

    public bool CanPublish()
    {
        return Lessons.Any(l => !l.IsDeleted);
    }

    public void Publish()
    {
        if (!CanPublish())
            throw new InvalidOperationException("Cannot publish a course without at least one active lesson.");
        
        Status = CourseStatus.Published;
        UpdatedAt = DateTime.UtcNow;
    }

    public void Unpublish()
    {
        Status = CourseStatus.Draft;
        UpdatedAt = DateTime.UtcNow;
    }

    public void SoftDelete()
    {
        IsDeleted = true;
        UpdatedAt = DateTime.UtcNow;
    }
}
