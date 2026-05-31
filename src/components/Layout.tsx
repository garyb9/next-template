import React from 'react';
import styled from 'styled-components';
import { GlobalStyles } from '@/styles/GlobalStyles';
import Navigation from './Navigation';

const PageWrapper = styled.div`
  min-height: 100vh;
  overflow-x: hidden;
  position: relative;
`;

const Main = styled.main`
  width: 100%;
`;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <PageWrapper>
    <GlobalStyles />
    <Navigation />
    <Main>{children}</Main>
  </PageWrapper>
);

export default Layout;
