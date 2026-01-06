const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface LoginResponse {
    token: string;
    email: string;
    isAdmin?: boolean;
}

interface Course {
    id: string;
    title: string;
    description: string;
    imageUrl: string | null;
    category: string | null;
    instructor: string | null;
    duration: string | null;
    level: string | null;
    status: number;
    createdAt: string;
    updatedAt: string;
}

interface CourseSummary {
    id: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    category: string | null;
    instructor: string | null;
    duration: string | null;
    level: string | null;
    status: number;
    totalLessons: number;
    lastModified: string;
}

interface Lesson {
    id: string;
    courseId: string;
    title: string;
    content: string | null;
    duration: string | null;
    order: number;
    createdAt: string;
    updatedAt: string;
}

interface PaginatedResult<T> {
    items: T[];
    totalCount: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

// Get auth header
function getAuthHeaders(): HeadersInit {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    return {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
}

// Auth
export async function login(email: string, password: string): Promise<LoginResponse> {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Login failed' }));
        throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();
    // Check if user is admin
    const isAdmin = email === 'admin@ephyx.com';
    return { ...data, isAdmin };
}

export async function register(email: string, password: string): Promise<void> {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Registration failed' }));
        throw new Error(error.message || 'Registration failed');
    }
}

// Courses
export async function getCourses(): Promise<Course[]> {
    const response = await fetch(`${API_URL}/courses`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch courses');
    return response.json();
}

export async function searchCourses(
    query?: string,
    status?: string,
    page: number = 1,
    pageSize: number = 10
): Promise<PaginatedResult<CourseSummary>> {
    const params = new URLSearchParams();
    if (query) params.append('q', query);
    if (status) params.append('status', status);
    params.append('page', page.toString());
    params.append('pageSize', pageSize.toString());

    const response = await fetch(`${API_URL}/courses/search?${params}`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to search courses');
    return response.json();
}

export async function getCourse(id: string): Promise<Course> {
    const response = await fetch(`${API_URL}/courses/${id}`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch course');
    return response.json();
}

export async function getCourseSummary(id: string): Promise<CourseSummary> {
    const response = await fetch(`${API_URL}/courses/${id}/summary`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch course summary');
    return response.json();
}

export async function createCourse(data: {
    title: string;
    description?: string;
    imageUrl?: string;
    category?: string;
    instructor?: string;
    duration?: string;
    level?: string;
}): Promise<Course> {
    const response = await fetch(`${API_URL}/courses`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to create course' }));
        throw new Error(error.message || 'Failed to create course');
    }
    return response.json();
}

export async function updateCourse(id: string, data: {
    title: string;
    description?: string;
    imageUrl?: string;
    category?: string;
    instructor?: string;
    duration?: string;
    level?: string;
}): Promise<Course> {
    const response = await fetch(`${API_URL}/courses/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to update course' }));
        throw new Error(error.message || 'Failed to update course');
    }
    return response.json();
}

export async function deleteCourse(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/courses/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to delete course');
}

export async function publishCourse(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/courses/${id}/publish`, {
        method: 'PATCH',
        headers: getAuthHeaders()
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to publish course' }));
        throw new Error(error.message || 'Failed to publish course');
    }
}

export async function unpublishCourse(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/courses/${id}/unpublish`, {
        method: 'PATCH',
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to unpublish course');
}

// Lessons
export async function getLessons(courseId: string): Promise<Lesson[]> {
    const response = await fetch(`${API_URL}/courses/${courseId}/lessons`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch lessons');
    return response.json();
}

export async function getLesson(courseId: string, lessonId: string): Promise<Lesson> {
    const response = await fetch(`${API_URL}/courses/${courseId}/lessons/${lessonId}`, {
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to fetch lesson');
    return response.json();
}

export async function createLesson(courseId: string, data: {
    title: string;
    order: number;
    content?: string;
    duration?: string;
}): Promise<Lesson> {
    const response = await fetch(`${API_URL}/courses/${courseId}/lessons`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to create lesson' }));
        throw new Error(error.message || 'Failed to create lesson');
    }
    return response.json();
}

export async function updateLesson(courseId: string, lessonId: string, data: {
    title: string;
    order: number;
    content?: string;
    duration?: string;
}): Promise<Lesson> {
    const response = await fetch(`${API_URL}/courses/${courseId}/lessons/${lessonId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ message: 'Failed to update lesson' }));
        throw new Error(error.message || 'Failed to update lesson');
    }
    return response.json();
}

export async function deleteLesson(courseId: string, lessonId: string): Promise<void> {
    const response = await fetch(`${API_URL}/courses/${courseId}/lessons/${lessonId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });

    if (!response.ok) throw new Error('Failed to delete lesson');
}

export async function reorderLesson(courseId: string, lessonId: string, direction: 'up' | 'down'): Promise<void> {
    const response = await fetch(`${API_URL}/courses/${courseId}/lessons/${lessonId}/reorder`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify({ direction })
    });

    if (!response.ok) throw new Error('Failed to reorder lesson');
}
