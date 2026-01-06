using Microsoft.AspNetCore.Identity;
using Ephyx.Domain.Entities;
using Ephyx.Domain.Enums;

namespace Ephyx.Infrastructure.Data;

public static class DbInitializer
{
    public static async Task SeedDataAsync(AppDbContext context, UserManager<ApplicationUser> userManager)
    {
        // Create test user (student)
        if (await userManager.FindByEmailAsync("test@ephyx.com") == null)
        {
            var testUser = new ApplicationUser
            {
                UserName = "test@ephyx.com",
                Email = "test@ephyx.com",
                EmailConfirmed = true,
                FullName = "Test User"
            };
            await userManager.CreateAsync(testUser, "Test123!");
        }

        // Create admin user
        if (await userManager.FindByEmailAsync("admin@ephyx.com") == null)
        {
            var adminUser = new ApplicationUser
            {
                UserName = "admin@ephyx.com",
                Email = "admin@ephyx.com",
                EmailConfirmed = true,
                FullName = "Administrador"
            };
            await userManager.CreateAsync(adminUser, "Admin123!");
        }

        // If courses already exist, skip seeding
        if (context.Courses.Any()) return;

        // Create courses matching the landing page
        var courses = new List<Course>
        {
            new Course
            {
                Id = Guid.NewGuid(),
                Title = "Curso Completo de React y Next.js",
                Description = "Aprende a desarrollar aplicaciones web modernas con React, Next.js y las mejores prácticas de la industria. Incluye proyectos prácticos reales.",
                ImageUrl = "/images/studio-workspace.svg",
                Category = "Desarrollo Web",
                Instructor = "Carlos Martínez",
                Duration = "40 horas",
                Level = "Intermedio",
                Status = CourseStatus.Published,
                CreatedAt = DateTime.UtcNow.AddDays(-30),
                UpdatedAt = DateTime.UtcNow.AddDays(-2)
            },
            new Course
            {
                Id = Guid.NewGuid(),
                Title = "Masterclass de Diseño UI/UX",
                Description = "Domina Figma, crea prototipos interactivos y diseña experiencias de usuario que conquisten a tus clientes. De principiante a profesional.",
                ImageUrl = "/images/venture-workspace.svg",
                Category = "Diseño UI/UX",
                Instructor = "Ana García",
                Duration = "35 horas",
                Level = "Principiante",
                Status = CourseStatus.Published,
                CreatedAt = DateTime.UtcNow.AddDays(-25),
                UpdatedAt = DateTime.UtcNow.AddDays(-1)
            },
            new Course
            {
                Id = Guid.NewGuid(),
                Title = "Desarrollo Web Moderno",
                Description = "Aprende a crear sitios web modernos con las últimas tecnologías y mejores prácticas del mercado.",
                ImageUrl = "/images/web-design.svg",
                Category = "Desarrollo Web",
                Instructor = "Carlos Martínez",
                Duration = "30 horas",
                Level = "Principiante",
                Status = CourseStatus.Published,
                CreatedAt = DateTime.UtcNow.AddDays(-20),
                UpdatedAt = DateTime.UtcNow.AddDays(-3)
            },
            new Course
            {
                Id = Guid.NewGuid(),
                Title = "Diseño de Producto Digital",
                Description = "Desarrolla productos digitales desde la concepción hasta la implementación final.",
                ImageUrl = "/images/product-design.svg",
                Category = "Diseño de Producto",
                Instructor = "Miguel Torres",
                Duration = "28 horas",
                Level = "Avanzado",
                Status = CourseStatus.Published,
                CreatedAt = DateTime.UtcNow.AddDays(-15),
                UpdatedAt = DateTime.UtcNow.AddDays(-5)
            },
            new Course
            {
                Id = Guid.NewGuid(),
                Title = "Investigación UX Profesional",
                Description = "Aprende metodologías de investigación para entender las necesidades reales de tus usuarios.",
                ImageUrl = "/images/user-research.svg",
                Category = "Investigación UX",
                Instructor = "Laura Sánchez",
                Duration = "25 horas",
                Level = "Intermedio",
                Status = CourseStatus.Published,
                CreatedAt = DateTime.UtcNow.AddDays(-10),
                UpdatedAt = DateTime.UtcNow.AddDays(-1)
            },
            new Course
            {
                Id = Guid.NewGuid(),
                Title = "Motion Graphics y Animación",
                Description = "Crea animaciones impactantes y gráficos en movimiento para proyectos multimedia.",
                ImageUrl = "/images/motion-graphics.svg",
                Category = "Motion Graphics",
                Instructor = "Carlos Martínez",
                Duration = "32 horas",
                Level = "Intermedio",
                Status = CourseStatus.Draft,
                CreatedAt = DateTime.UtcNow.AddDays(-5),
                UpdatedAt = DateTime.UtcNow
            }
        };

        context.Courses.AddRange(courses);
        await context.SaveChangesAsync();

        // Add lessons to each course
        var lessonData = new Dictionary<string, List<(string Title, string Content, string Duration)>>
        {
            ["Curso Completo de React y Next.js"] = new()
            {
                ("Introducción a React", "En esta lección aprenderás los conceptos fundamentales de React, incluyendo la creación de componentes, JSX y el DOM virtual.", "45 min"),
                ("Componentes y Props", "Profundizaremos en la creación de componentes reutilizables y cómo pasar datos entre ellos usando props.", "1h 20min"),
                ("Estado y Hooks", "Domina el manejo del estado con useState, useEffect, useContext, useReducer y useRef.", "2h"),
                ("Routing con Next.js", "Aprende el sistema de routing de Next.js, incluyendo rutas dinámicas y el App Router.", "1h 30min"),
                ("API Routes y Fetching", "Crea APIs serverless con Next.js y aprende las estrategias de fetch de datos.", "2h"),
                ("Deploy y Optimización", "Despliega tu aplicación en Vercel y optimiza el rendimiento.", "1h 15min")
            },
            ["Masterclass de Diseño UI/UX"] = new()
            {
                ("Fundamentos del Diseño Visual", "Aprende los principios del diseño visual: color, tipografía, espaciado, jerarquía y composición.", "1h"),
                ("Introducción a Figma", "Domina la herramienta de diseño más popular, desde la interfaz hasta auto-layout y componentes.", "2h"),
                ("Wireframing y Prototipos", "Crea wireframes efectivos y prototipos interactivos que comuniquen tu visión de diseño.", "1h 45min"),
                ("Sistemas de Diseño", "Construye sistemas de diseño escalables con tokens, componentes y documentación.", "2h 30min"),
                ("Diseño Responsive", "Aprende a diseñar para múltiples dispositivos y tamaños de pantalla.", "1h 30min")
            },
            ["Desarrollo Web Moderno"] = new()
            {
                ("HTML5 Semántico", "Aprende a estructurar contenido web de forma semántica y accesible.", "1h 30min"),
                ("CSS3 y Flexbox", "Domina el diseño con CSS moderno, Flexbox y Grid Layout.", "2h"),
                ("JavaScript ES6+", "Fundamentos de JavaScript moderno: arrow functions, destructuring, async/await.", "3h"),
                ("APIs REST", "Aprende a consumir APIs y manejar datos asíncronos.", "2h"),
                ("Git y Control de Versiones", "Gestiona tu código con Git y colabora en proyectos.", "1h")
            },
            ["Diseño de Producto Digital"] = new()
            {
                ("Design Thinking", "Metodología de innovación centrada en el usuario.", "2h"),
                ("Product Discovery", "Técnicas para descubrir las necesidades reales del mercado.", "1h 45min"),
                ("MVP y Validación", "Construye y valida tu producto mínimo viable.", "2h"),
                ("Métricas de Producto", "Mide el éxito de tu producto con las métricas correctas.", "1h 30min")
            },
            ["Investigación UX Profesional"] = new()
            {
                ("Métodos de Investigación", "Cuantitativo vs cualitativo: cuándo usar cada método.", "1h 30min"),
                ("Entrevistas con Usuarios", "Técnicas para obtener insights valiosos de tus usuarios.", "2h"),
                ("Tests de Usabilidad", "Planifica y ejecuta tests que mejoren tu producto.", "2h 30min")
            },
            ["Motion Graphics y Animación"] = new()
            {
                ("Principios de Animación", "Los 12 principios de animación aplicados a motion graphics.", "1h 45min"),
                ("After Effects Básico", "Domina la herramienta principal de motion graphics.", "3h"),
                ("Animaciones con CSS", "Crea animaciones web performantes con CSS.", "2h"),
                ("Lottie y Web", "Exporta animaciones para la web con Lottie.", "1h 30min")
            }
        };

        foreach (var course in courses)
        {
            if (lessonData.TryGetValue(course.Title, out var lessons))
            {
                int order = 1;
                foreach (var (title, content, duration) in lessons)
                {
                    context.Lessons.Add(new Lesson
                    {
                        Id = Guid.NewGuid(),
                        CourseId = course.Id,
                        Title = title,
                        Content = content,
                        Duration = duration,
                        Order = order++,
                        CreatedAt = course.CreatedAt.AddHours(order),
                        UpdatedAt = course.UpdatedAt
                    });
                }
            }
        }

        await context.SaveChangesAsync();
    }
}
