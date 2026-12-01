import { useState } from 'react';
import { CourseDetailsPage } from './pages/CourseDetailsPage';

export default function App() {
  const [isAuthorized, setIsAuthorized] = useState(true);

  return (
    <main>
      <div style={{ padding: '12px 20px', backgroundColor: '#f3f4f6', textAlign: 'right' }}>
        <button onClick={() => setIsAuthorized((prev) => !prev)}>
          {isAuthorized ? 'Вийти з акаунту (Глєб)' : 'Увійти як Глєб'}
        </button>
      </div>

      <CourseDetailsPage isAuthorized={isAuthorized} userName="Глєб" />
    </main>
  );
}
