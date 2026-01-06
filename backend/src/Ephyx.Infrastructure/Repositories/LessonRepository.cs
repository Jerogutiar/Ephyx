using Microsoft.EntityFrameworkCore;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Interfaces;
using Ephyx.Infrastructure.Data;

namespace Ephyx.Infrastructure.Repositories;

public class LessonRepository : ILessonRepository
{
    private readonly AppDbContext _context;

    public LessonRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<Lesson?> GetByIdAsync(Guid id)
    {
        return await _context.Lessons.FindAsync(id);
    }

    public async Task<IEnumerable<Lesson>> GetByCourseIdAsync(Guid courseId)
    {
        return await _context.Lessons
            .Where(l => l.CourseId == courseId)
            .OrderBy(l => l.Order)
            .ToListAsync();
    }

    public async Task<bool> OrderExistsInCourseAsync(Guid courseId, int order, Guid? excludeLessonId = null)
    {
        var query = _context.Lessons
            .Where(l => l.CourseId == courseId && l.Order == order);

        if (excludeLessonId.HasValue)
        {
            query = query.Where(l => l.Id != excludeLessonId.Value);
        }

        return await query.AnyAsync();
    }

    public async Task<int> GetNextOrderForCourseAsync(Guid courseId)
    {
        var maxOrder = await _context.Lessons
            .Where(l => l.CourseId == courseId)
            .MaxAsync(l => (int?)l.Order) ?? 0;

        return maxOrder + 1;
    }

    public async Task<Lesson> AddAsync(Lesson lesson)
    {
        lesson.Id = Guid.NewGuid();
        lesson.CreatedAt = DateTime.UtcNow;
        lesson.UpdatedAt = DateTime.UtcNow;

        await _context.Lessons.AddAsync(lesson);
        await _context.SaveChangesAsync();
        return lesson;
    }

    public async Task UpdateAsync(Lesson lesson)
    {
        lesson.UpdatedAt = DateTime.UtcNow;
        _context.Lessons.Update(lesson);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(Guid id)
    {
        var lesson = await _context.Lessons.FindAsync(id);
        if (lesson != null)
        {
            lesson.SoftDelete();
            await _context.SaveChangesAsync();
        }
    }

    public async Task UpdateMultipleAsync(IEnumerable<Lesson> lessons)
    {
        foreach (var lesson in lessons)
        {
            lesson.UpdatedAt = DateTime.UtcNow;
        }
        _context.Lessons.UpdateRange(lessons);
        await _context.SaveChangesAsync();
    }
}
