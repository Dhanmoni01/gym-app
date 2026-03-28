import styled, { css, keyframes } from 'styled-components';

// ─── Animations ──────────────────────────────────────────────────────────────

const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
`;

// ─── Shared ───────────────────────────────────────────────────────────────────

export const LandingWrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.gmColorBackgroundPrimary};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
`;

export const SectionEyebrow = styled.p`
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
  text-transform: uppercase;
  letter-spacing: 0.06em;
  text-align: center;
  margin: 0 0 0.75rem;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(1.75rem, 4vw, 2.5rem);
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  margin: 0 0 0.75rem;
  text-align: center;
`;

export const SectionSubtitle = styled.p`
  font-size: 1.0625rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  text-align: center;
  margin: 0;
`;

// ─── Hero ─────────────────────────────────────────────────────────────────────

export const HeroSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 6rem 2rem 4rem;
  min-height: calc(100vh - 4.5rem);
  background: radial-gradient(
    ellipse 80% 60% at 50% -20%,
    rgba(255, 87, 34, 0.12),
    transparent
  );
  animation: ${fadeUp} 0.6s ease both;
`;

export const HeroBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 1rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderAccent};
  border-radius: ${({ theme }) => theme.radius.pill};
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.medium};
  margin-bottom: 2rem;
`;

export const HeroTitle = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4.5rem);
  font-weight: ${({ theme }) => theme.typography.fontWeight.black};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin: 0 0 1.5rem;

  span {
    color: ${({ theme }) => theme.colors.gmColorTextAccent};
  }
`;

export const HeroSubtitle = styled.p`
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  max-width: 42rem;
  line-height: 1.6;
  margin: 0 0 2.5rem;
`;

export const HeroCTA = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`;

// ─── Logos Bar ────────────────────────────────────────────────────────────────

export const LogosBar = styled.section`
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border-top: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
  padding: 2.5rem 2rem;
  text-align: center;
`;

export const LogosLabel = styled.p`
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0 0 1.5rem;
`;

export const LogosRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2.5rem;
  flex-wrap: wrap;
`;

export const LogoItem = styled.span`
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  letter-spacing: -0.02em;
  transition: color 0.15s ease;
  cursor: default;

  &:hover {
    color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  }
`;

// ─── Features ─────────────────────────────────────────────────────────────────

export const FeaturesSection = styled.section`
  padding: 6rem 2rem;
  max-width: 72rem;
  margin: 0 auto;
`;

export const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
`;

export const FeatureCard = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderCard};
  border-radius: ${({ theme }) => theme.radius.card};
  padding: 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.gmColorBorderAccent};
    transform: translateY(-2px);
  }
`;

export const FeatureIcon = styled.div`
  font-size: 2rem;
`;

export const FeatureTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0;
`;

export const FeatureText = styled.p`
  font-size: 0.9375rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  margin: 0;
  line-height: 1.6;
`;

// ─── How It Works ─────────────────────────────────────────────────────────────

export const HowSection = styled.section`
  padding: 6rem 2.5rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border-top: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
`;

export const HowInner = styled.div`
  max-width: 68rem;
  margin: 0 auto;
`;

export const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-top: 3.5rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 1.75rem;
    left: calc(12.5% + 0.5rem);
    right: calc(12.5% + 0.5rem);
    height: 2px;
    background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
    opacity: 0.35;
    z-index: 0;
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 2.5rem;

    &::before { display: none; }
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const StepBox = styled.div`
  text-align: center;
  padding: 0 1rem;
  position: relative;
  z-index: 1;
`;

export const StepNumber = styled.div`
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  color: #fff;
  font-size: 1.25rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.125rem;
  box-shadow:
    0 0 0 6px ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle},
    0 0 0 12px ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
`;

export const StepTitle = styled.h4`
  font-size: 1rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0 0 0.5rem;
`;

export const StepDesc = styled.p`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  line-height: 1.7;
  margin: 0;
`;

// ─── AI Section ───────────────────────────────────────────────────────────────

export const AISection = styled.section`
  padding: 6rem 2.5rem;
  max-width: 68rem;
  margin: 0 auto;
`;

export const AIInner = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-top: 3.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`;

export const AIFeaturesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const AIFeatureItem = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-start;
`;

export const AIFeatureIconBox = styled.div`
  width: 2.625rem;
  height: 2.625rem;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  display: grid;
  place-items: center;
  font-size: 1.25rem;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderAccent};
`;

export const AIFeatureContent = styled.div``;

export const AIFeatureTitle = styled.h4`
  font-size: 0.9375rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  margin: 0 0 0.375rem;
`;

export const AIFeatureDesc = styled.p`
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  line-height: 1.6;
  margin: 0;
`;

// ─── AI Chat Demo ─────────────────────────────────────────────────────────────

export const AIChatDemo = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: 1.25rem;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.modal};
`;

export const AIChatHeader = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  padding: 1rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const AIChatAvatar = styled.div`
  width: 2.25rem;
  height: 2.25rem;
  background: rgba(255, 255, 255, 0.18);
  border-radius: 0.625rem;
  display: grid;
  place-items: center;
  font-size: 1.125rem;
  flex-shrink: 0;
`;

export const AIChatHeaderInfo = styled.div``;

export const AIChatName = styled.p`
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: #fff;
  font-size: 0.875rem;
  margin: 0;
`;

export const AIChatStatus = styled.p`
  font-size: 0.6875rem;
  color: rgba(255, 255, 255, 0.65);
  margin: 0;
`;

export const AIChatMessages = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundTertiary};
  min-height: 14rem;
`;

export const AIChatMessage = styled.div<{ $isUser?: boolean }>`
  max-width: 80%;
  padding: 0.625rem 0.875rem;
  font-size: 0.8125rem;
  line-height: 1.6;
  border-radius: 0.875rem;

  ${({ $isUser, theme }) =>
    $isUser
      ? css`
          align-self: flex-end;
          background: ${theme.colors.gmColorBackgroundAccent};
          color: #fff;
          border-bottom-right-radius: 0.25rem;
        `
      : css`
          align-self: flex-start;
          background: ${theme.colors.gmColorBackgroundElevated};
          color: ${theme.colors.gmColorTextPrimary};
          border: 1px solid ${theme.colors.gmColorBorderDefault};
          border-bottom-left-radius: 0.25rem;
        `}
`;

export const AIChatInputBar = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
`;

export const AIChatInputField = styled.div`
  flex: 1;
  background: ${({ theme }) => theme.colors.gmColorBackgroundTertiary};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: 0.375rem;
  padding: 0.5rem 0.75rem;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
`;

export const AIChatSendBtn = styled.button`
  width: 2rem;
  height: 2rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  border-radius: 0.375rem;
  display: grid;
  place-items: center;
  color: #fff;
  font-size: 0.8125rem;
  cursor: pointer;
  border: none;
  flex-shrink: 0;
  transition: opacity 0.15s;

  &:hover { opacity: 0.85; }
`;

// ─── Pricing ──────────────────────────────────────────────────────────────────

export const PricingSection = styled.section`
  padding: 6rem 2.5rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundSecondary};
  border-top: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
  border-bottom: 1px solid ${({ theme }) => theme.colors.gmColorBorderSubtle};
`;

export const PricingInner = styled.div`
  max-width: 62rem;
  margin: 0 auto;
`;

export const PricingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-top: 3.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    max-width: 26rem;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const PriceCard = styled.div<{ $featured?: boolean }>`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1.5px solid
    ${({ $featured, theme }) =>
      $featured ? theme.colors.gmColorBorderAccent : theme.colors.gmColorBorderDefault};
  border-radius: 1.5rem;
  padding: 2rem;
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  ${({ $featured, theme }) =>
    $featured &&
    css`
      background: ${theme.colors.gmColorBackgroundElevated};
      box-shadow: ${theme.shadows.accentLg};
    `}

  &:hover {
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`;

export const FeaturedBadge = styled.span`
  position: absolute;
  top: 1.125rem;
  right: 1.125rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  color: #fff;
  font-size: 0.625rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  padding: 0.1875rem 0.625rem;
  border-radius: ${({ theme }) => theme.radius.pill};
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

export const PlanName = styled.p`
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0 0 0.625rem;
`;

export const PriceAmount = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
  margin-bottom: 0.375rem;
`;

export const PriceNumber = styled.span`
  font-size: 2.625rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  color: ${({ theme }) => theme.colors.gmColorTextHeading};
  letter-spacing: -0.04em;
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  line-height: 1;
`;

export const PricePer = styled.span`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
`;

export const PriceSub = styled.p`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  margin: 0 0 1.5rem;
  line-height: 1.5;
`;

export const PriceDivider = styled.hr`
  height: 1px;
  background: ${({ theme }) => theme.colors.gmColorBorderDefault};
  border: none;
  margin: 0 0 1.25rem;
`;

export const PriceFeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0 0 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
`;

export const PriceFeatureItem = styled.li<{ $included: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  font-size: 0.8125rem;
  color: ${({ $included, theme }) =>
    $included ? theme.colors.gmColorTextPrimary : theme.colors.gmColorTextTertiary};

  &::before {
    content: '${({ $included }) => ($included ? '✓' : '✗')}';
    width: 1.25rem;
    height: 1.25rem;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.6875rem;
    font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
    flex-shrink: 0;
    background: ${({ $included, theme }) =>
      $included
        ? theme.colors.gmColorStatusSuccessBg
        : theme.colors.gmColorStatusNeutralBg};
    color: ${({ $included, theme }) =>
      $included
        ? theme.colors.gmColorStatusSuccessText
        : theme.colors.gmColorTextTertiary};
  }
`;

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const TestimonialsSection = styled.section`
  padding: 6rem 2.5rem;
  max-width: 68rem;
  margin: 0 auto;
`;

export const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  margin-top: 3.5rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    max-width: 26rem;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const TestiCard = styled.div`
  background: ${({ theme }) => theme.colors.gmColorBackgroundCard};
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderDefault};
  border-radius: 1rem;
  padding: 1.75rem;
  transition: transform 0.2s ease, border-color 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.colors.gmColorBorderAccent};
  }
`;

export const TestiStars = styled.div`
  font-size: 0.875rem;
  margin-bottom: 0.875rem;
  letter-spacing: 0.1em;
`;

export const TestiText = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.gmColorTextSecondary};
  line-height: 1.75;
  margin: 0 0 1.25rem;
  font-style: italic;
  position: relative;

  &::before {
    content: '"';
    font-size: 3rem;
    line-height: 0;
    vertical-align: -0.75rem;
    color: ${({ theme }) => theme.colors.gmColorTextAccent};
    font-style: normal;
    margin-right: 0.125rem;
    opacity: 0.6;
  }
`;

export const TestiAuthor = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

export const TestiAvatar = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccentSubtle};
  color: ${({ theme }) => theme.colors.gmColorTextAccent};
  font-size: 0.875rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  display: grid;
  place-items: center;
  flex-shrink: 0;
  border: 1px solid ${({ theme }) => theme.colors.gmColorBorderAccent};
`;

export const TestiName = styled.p`
  font-size: 0.8125rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: ${({ theme }) => theme.colors.gmColorTextPrimary};
  margin: 0;
`;

export const TestiGym = styled.p`
  font-size: 0.6875rem;
  color: ${({ theme }) => theme.colors.gmColorTextTertiary};
  margin: 0;
`;

// ─── CTA Banner ───────────────────────────────────────────────────────────────

export const CTASection = styled.section`
  padding: 6.25rem 2.5rem;
  background: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  position: relative;
  overflow: hidden;
  text-align: center;

  /* Decorative radial highlight */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 70% 80% at 50% 0%, rgba(255,255,255,0.08), transparent);
    pointer-events: none;
  }
`;

export const CTATitle = styled.h2`
  font-size: clamp(2rem, 5vw, 2.75rem);
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  color: #fff;
  letter-spacing: -0.04em;
  line-height: 1.1;
  margin: 0 0 1rem;
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
  position: relative;
`;

export const CTASubtitle = styled.p`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.7;
  margin: 0 auto 2.25rem;
  max-width: 37rem;
  position: relative;
`;

export const CTAButtons = styled.div`
  display: flex;
  gap: 0.875rem;
  justify-content: center;
  flex-wrap: wrap;
  position: relative;
`;

export const CTAButtonWhite = styled.button`
  padding: 0.875rem 2rem;
  background: #fff;
  color: ${({ theme }) => theme.colors.gmColorBackgroundAccent};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  font-size: 0.9375rem;
  border: none;
  border-radius: 0.625rem;
  cursor: pointer;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  transition: transform 0.15s ease, box-shadow 0.15s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
  }
`;

export const CTAButtonOutline = styled.button`
  padding: 0.875rem 2rem;
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
  font-weight: ${({ theme }) => theme.typography.fontWeight.semibold};
  font-size: 0.9375rem;
  border: 1.5px solid rgba(255, 255, 255, 0.28);
  border-radius: 0.625rem;
  cursor: pointer;
  font-family: ${({ theme }) => theme.typography.fontFamily.primary};
  transition: background 0.15s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.18);
  }
`;

// ─── Footer ───────────────────────────────────────────────────────────────────

export const FooterSection = styled.footer`
  background: #0f172a;
  padding: 3.75rem 2.5rem 2rem;
`;

export const FooterInner = styled.div`
  max-width: 68rem;
  margin: 0 auto;
`;

export const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const FooterBrandName = styled.p`
  font-size: 1.375rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.extrabold};
  color: #fff;
  margin: 0 0 0.625rem;
  font-family: ${({ theme }) => theme.typography.fontFamily.display};
`;

export const FooterBrandDesc = styled.p`
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.38);
  line-height: 1.7;
  margin: 0;
  max-width: 16rem;
`;

export const FooterColTitle = styled.p`
  font-size: 0.75rem;
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 0 0 1rem;
`;

export const FooterLink = styled.a`
  display: block;
  font-size: 0.8125rem;
  color: rgba(255, 255, 255, 0.38);
  margin-bottom: 0.625rem;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.15s ease;

  &:hover {
    color: rgba(255, 255, 255, 0.78);
  }
`;

export const FooterBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const FooterCopy = styled.p`
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.28);
  margin: 0;
`;

export const FooterBadges = styled.div`
  display: flex;
  gap: 0.625rem;
  flex-wrap: wrap;
`;

export const FooterBadge = styled.span`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 0.25rem;
  padding: 0.25rem 0.625rem;
  font-size: 0.6875rem;
  color: rgba(255, 255, 255, 0.38);
  font-family: ${({ theme }) => theme.typography.fontFamily.mono};
`;
