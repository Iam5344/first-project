import { useState } from 'react';
import { Review } from '../types/course';

interface CourseReviewsProps {
  reviews: Review[];
  isAuthorized: boolean;
  userName?: string;
  onAddReview: (review: Omit<Review, 'id'>) => void;
}

export function CourseReviews({
  reviews,
  isAuthorized,
  userName = 'Студент',
  onAddReview,
}: CourseReviewsProps) {
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    onAddReview({
      author: userName,
      rating,
      comment: comment.trim(),
    });

    setComment('');
    setRating(5);
  };

  return (
    <section style={{ marginTop: '24px' }}>
      <h3>Відгуки про курс ({reviews.length})</h3>
     {isAuthorized ? (
        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            marginBottom: '20px',
            backgroundColor: '#f9fafb',
          }}
        >
          <h4 style={{ margin: 0 }}>Залишити відгук як {userName}</h4>

          <div>
            <label style={{ marginRight: '8px' }}>Оцінка:</label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              style={{ padding: '4px 8px', borderRadius: '4px' }}
            >
              {[5, 4, 3, 2, 1].map((num) => (
                <option key={num} value={num}>
                  {num} ★
                </option>
              ))}
            </select>
          </div>

          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Напишіть ваш відгук про курс..."
            required
            style={{
              padding: '8px',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
              resize: 'vertical',
            }}
          />

          <button
            type="submit"
            style={{
              alignSelf: 'flex-start',
              padding: '8px 16px',
              backgroundColor: '#2563eb',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Додати відгук
          </button>
        </form>
      ) : (
        <p
          style={{
            padding: '12px',
            backgroundColor: '#fef3c7',
            color: '#92400e',
            borderRadius: '6px',
          }}
        >
          Увійдіть в акаунт, щоб залишити відгук про курс.
        </p>
      )}


      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {reviews.map((rev) => (
          <div
            key={rev.id}
            style={{
              padding: '12px',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              backgroundColor: '#ffffff',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
              <strong>{rev.author}</strong>
              <span style={{ color: '#f59e0b', fontWeight: 'bold' }}>{'★'.repeat(rev.rating)}</span>
            </div>
            <p style={{ margin: 0, color: '#374151' }}>{rev.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
