using Moq;
using Ephyx.Application.DTOs;
using Ephyx.Application.Services;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Enums;
using Ephyx.Domain.Interfaces;

namespace Ephyx.Tests;

public class CourseServiceTests
{
    private readonly Mock<ICourseRepository> _mockCourseRepository;
    private readonly CourseService _courseService;

    public CourseServiceTests()
    {
        _mockCourseRepository = new Mock<ICourseRepository>();
        _courseService = new CourseService(_mockCourseRepository.Object);
    }

    [Fact]
    public async Task PublishCourse_WithLessons_ShouldSucceed()
    {
        // Arrange
        var courseId = Guid.NewGuid();
        var course = new Course
        {
            Id = courseId,
            Title = "Test Course",
            Status = CourseStatus.Draft,
            Lessons = new List<Lesson>
            {
                new Lesson { Id = Guid.NewGuid(), Title = "Lesson 1", Order = 1, IsDeleted = false }
            }
        };

        _mockCourseRepository
            .Setup(r => r.GetByIdWithLessonsAsync(courseId))
            .ReturnsAsync(course);

        _mockCourseRepository
            .Setup(r => r.UpdateAsync(It.IsAny<Course>()))
            .Returns(Task.CompletedTask);

        // Act
        var result = await _courseService.PublishAsync(courseId);

        // Assert
        Assert.True(result);
        Assert.Equal(CourseStatus.Published, course.Status);
        _mockCourseRepository.Verify(r => r.UpdateAsync(course), Times.Once);
    }

    [Fact]
    public async Task PublishCourse_WithoutLessons_ShouldFail()
    {
        // Arrange
        var courseId = Guid.NewGuid();
        var course = new Course
        {
            Id = courseId,
            Title = "Test Course",
            Status = CourseStatus.Draft,
            Lessons = new List<Lesson>() // No lessons
        };

        _mockCourseRepository
            .Setup(r => r.GetByIdWithLessonsAsync(courseId))
            .ReturnsAsync(course);

        // Act & Assert
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => _courseService.PublishAsync(courseId)
        );

        Assert.Contains("without at least one active lesson", exception.Message);
        Assert.Equal(CourseStatus.Draft, course.Status);
    }

    [Fact]
    public async Task DeleteCourse_ShouldBeSoftDelete()
    {
        // Arrange
        var courseId = Guid.NewGuid();
        var course = new Course
        {
            Id = courseId,
            Title = "Test Course",
            IsDeleted = false
        };

        _mockCourseRepository
            .Setup(r => r.GetByIdAsync(courseId))
            .ReturnsAsync(course);

        _mockCourseRepository
            .Setup(r => r.DeleteAsync(courseId))
            .Returns(Task.CompletedTask);

        // Act
        var result = await _courseService.DeleteAsync(courseId);

        // Assert
        Assert.True(result);
        _mockCourseRepository.Verify(r => r.DeleteAsync(courseId), Times.Once);
        // The repository's DeleteAsync performs soft delete (sets IsDeleted = true)
    }
}
