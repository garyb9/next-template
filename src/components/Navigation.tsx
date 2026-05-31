import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { theme } from '@/styles/theme';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/consts';

const Nav = styled.nav<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  border-bottom: 1px solid ${(p) => (p.$scrolled ? theme.colors.border : 'transparent')};
  background-color: ${(p) => (p.$scrolled ? 'rgba(10, 10, 10, 0.92)' : 'rgba(10, 10, 10, 0)')};
  backdrop-filter: ${(p) => (p.$scrolled ? 'blur(12px)' : 'none')};
  -webkit-backdrop-filter: ${(p) => (p.$scrolled ? 'blur(12px)' : 'none')};
  transition:
    background-color ${theme.transitions.base},
    border-color ${theme.transitions.base},
    backdrop-filter ${theme.transitions.base};
`;

const NavContainer = styled.div`
  max-width: ${theme.maxWidth.content};
  margin: 0 auto;
  padding: 0 ${theme.spacing.xl};
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.md}) {
    padding: 0 ${theme.spacing.md};
  }
`;

const Logo = styled.a`
  font-family: ${theme.fonts.heading};
  font-size: ${theme.fontSizes.lg};
  font-weight: 700;
  color: ${theme.colors.text};
  text-decoration: none;
  letter-spacing: -0.02em;

  &:hover {
    color: ${theme.colors.accent};
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.md}) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-size: ${theme.fontSizes.sm};
  font-weight: 500;
  color: ${theme.colors.textSecondary};
  text-decoration: none;
  transition: color ${theme.transitions.fast};

  &:hover {
    color: ${theme.colors.text};
  }
`;

const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <Nav $scrolled={scrolled} role="navigation" aria-label="Main navigation">
      <NavContainer>
        <Logo href="/">{SITE_CONFIG.name}</Logo>
        <NavLinks>
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </NavLinks>
      </NavContainer>
    </Nav>
  );
};

export default Navigation;
