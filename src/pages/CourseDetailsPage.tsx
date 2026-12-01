import { useState } from 'react';
import { Course, Review } from '../types/course';
import { CourseReviews } from '../components/CourseReviews';

const initialCourse: Course = {
  id: 1,
  title: 'React & TypeScript: Сучасна розробка',
  instructor: 'Володимир Юркевич',
  duration: '8 тижнів',
  description:
    'Повний курс із розробки веб-додатків на React із типізацією на TypeScript, роботою з формами, станом та API.',
  reviews: [
    { id: 1, author: 'Олександр', rating: 5, comment: 'Чудовий курс, багато практики!' },
    { id: 2, author: 'Марія', rating: 4, comment: 'Зрозуміла подача матеріалу.' },
  ],
};

interface CourseDetailsPageProps {
  isAuthorized: boolean;
  userName?: string;
}

export function CourseDetailsPage({ isAuthorized, userName }: CourseDetailsPageProps) {
  const [course, setCourse] = useState<Course>(initialCourse);

  const handleAddReview = (newReview: Omit<Review, 'id'>) => {
    setCourse((prev) => ({
      ...prev,
      reviews: [
        { ...newReview, id: Date.now() },
        ...prev.reviews,
      ],
    }));
  };

  return (
    <div style={{ maxWidth: '750px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>

      <article
        style={{
          padding: '24px',
          border: '1px solid #d1d5db',
          borderRadius: '10px',
          backgroundColor: '#ffffff',
        }}
      >
        <h1 style={{ marginTop: 0 }}>{course.title}</h1>
        <p style={{ color: '#4b5563', margin: '4px 0' }}>
          <strong>Викладач:</strong> {course.instructor}
        </p>
        <p style={{ color: '#4b5563', margin: '4px 0 16px 0' }}>
          <strong>Тривалість:</strong> {course.duration}
        </p>
        <p style={{ lineHeight: '1.6', margin: 0 }}>{course.description}</p>
      </article>


      <CourseReviews
        reviews={course.reviews}
        isAuthorized={isAuthorized}
        userName={userName}
        onAddReview={handleAddReview}
      />
    </div>
  );
}
