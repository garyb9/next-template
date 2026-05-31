import React from 'react';
import Head from 'next/head';
import type { NextPage } from 'next';
import styled from 'styled-components';
import Layout from '@/components/Layout';
import { SEO } from '@/lib/consts';
import { theme } from '@/styles/theme';

const Section = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: ${theme.spacing['4xl']} ${theme.spacing.xl};
  text-align: center;
`;

const Title = styled.h1`
  font-size: ${theme.fontSizes['4xl']};
  font-weight: 700;
  margin-bottom: ${theme.spacing.md};
`;

const Subtitle = styled.p`
  font-size: ${theme.fontSizes.lg};
  color: ${theme.colors.textSecondary};
  max-width: ${theme.maxWidth.narrow};
`;

const Home: NextPage = () => (
  <Layout>
    <Head>
      <title>{SEO.title}</title>
    </Head>
    <Section>
      <Title>Hello, World.</Title>
      <Subtitle>Replace this with your content.</Subtitle>
    </Section>
  </Layout>
);

export default Home;
