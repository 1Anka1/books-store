import { Suspense } from 'react';
import { BookRoutes } from './BookRoutes';

function App() {
  return (
    <Suspense fallback={'Loading'}>
      <BookRoutes />
    </Suspense>
  );
}

export default App;
