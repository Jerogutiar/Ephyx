using Moq;
using Ephyx.Application.DTOs;
using Ephyx.Application.Services;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Interfaces;

namespace Ephyx.Tests;

public class LessonServiceTests
{
    private readonly Mock<ILessonRepository> _mockLessonRepository;
    private readonly Mock<ICourseRepository> _mockCourseRepository;
    private readonly LessonService _lessonService;

    public LessonServiceTests()
    {
        _mockLessonRepository = new Mock<ILessonRepository>();
        _mockCourseRepository = new Mock<ICourseRepository>();
        _lessonService = new LessonService(_mockLessonRepository.Object, _mockCourseRepository.Object);
    }

    [Fact]
    public async Task CreateLesson_WithUniqueOrder_ShouldSucceed()
    {
        // Arrange
        var courseId = Guid.NewGuid();
        var course = new Course { Id = courseId, Title = "Test Course" };
        var dto = new CreateLessonDto("New Lesson", 1);

        _mockCourseRepository
            .Setup(r => r.GetByIdAsync(courseId))
            .ReturnsAsync(course);

        _mockLessonRepository
            .Setup(r => r.OrderExistsInCourseAsync(courseId, 1, null))
            .ReturnsAsync(false); // Order doesn't exist

        _mockLessonRepository
            .Setup(r => r.AddAsync(It.IsAny<Lesson>()))
            .ReturnsAsync((Lesson l) => 
            {
                l.Id = Guid.NewGuid();
                return l;
            });

        // Act
        var result = await _lessonService.CreateAsync(courseId, dto);

        // Assert
        Assert.NotNull(result);
        Assert.Equal("New Lesson", result.Title);
        Assert.Equal(1, result.Order);
        _mockLessonRepository.Verify(r => r.AddAsync(It.IsAny<Lesson>()), Times.Once);
    }

    [Fact]
    public async Task CreateLesson_WithDuplicateOrder_ShouldFail()
    {
        // Arrange
        var courseId = Guid.NewGuid();
        var course = new Course { Id = courseId, Title = "Test Course" };
        var dto = new CreateLessonDto("New Lesson", 1);

        _mockCourseRepository
            .Setup(r => r.GetByIdAsync(courseId))
            .ReturnsAsync(course);

        _mockLessonRepository
            .Setup(r => r.OrderExistsInCourseAsync(courseId, 1, null))
            .ReturnsAsync(true); // Order already exists

        // Act & Assert
        var exception = await Assert.ThrowsAsync<InvalidOperationException>(
            () => _lessonService.CreateAsync(courseId, dto)
        );

        Assert.Contains("order 1 already exists", exception.Message);
        _mockLessonRepository.Verify(r => r.AddAsync(It.IsAny<Lesson>()), Times.Never);
    }
}
