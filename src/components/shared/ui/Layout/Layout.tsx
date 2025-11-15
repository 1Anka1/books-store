import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../../../Header/Header';
import { Footer } from '../../../Footer/Footer';
import * as SC from './Layout.styled';

export const Layout = () => {
  return (
    <>
      <Header />
      <SC.Main>
        <Suspense fallback={'Loading'}>
          <Outlet />
        </Suspense>
      </SC.Main>
      <Footer />
    </>
  );
};
