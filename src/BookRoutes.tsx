import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/shared/ui/Layout/Layout';
import { Home } from './pages/Home/Home';
import { Authentication } from './pages/Authentication/Authentication';
import { Favorites } from './pages/Favorites/Favorites';
import { Basket } from './pages/Basket/Basket';
import { SearchBooks } from './pages/SearchBooks/SearchBooks';
import { BookDetails } from './pages/BookDetails/BookDetails';

export const BookRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="basket" element={<Basket />} />
        <Route path="/search/:query" element={<SearchBooks />} />
        <Route path="/book/:query" element={<BookDetails />} />

        <Route path="authentication" element={<Authentication />} />
      </Route>
      {/* <Route path="*" element={<Error />} /> */}
    </Routes>
  );
};
