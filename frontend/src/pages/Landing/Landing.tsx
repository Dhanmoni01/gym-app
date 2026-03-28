import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@Components/atoms/Button';
import { LandingNav } from '@Components/organisms/LandingNav';
import { ROUTES } from '@Constants/routes';
import {
  // Shared
  LandingWrapper,
  SectionEyebrow,
  SectionTitle,
  SectionSubtitle,
  // Hero
  HeroSection,
  HeroBadge,
  HeroTitle,
  HeroSubtitle,
  HeroCTA,
  // Logos
  LogosBar,
  LogosLabel,
  LogosRow,
  LogoItem,
  // Features
  FeaturesSection,
  FeatureGrid,
  FeatureCard,
  FeatureIcon,
  FeatureTitle,
  FeatureText,
  // How it works
  HowSection,
  HowInner,
  StepsGrid,
  StepBox,
  StepNumber,
  StepTitle,
  StepDesc,
  // AI section
  AISection,
  AIInner,
  AIFeaturesList,
  AIFeatureItem,
  AIFeatureIconBox,
  AIFeatureContent,
  AIFeatureTitle,
  AIFeatureDesc,
  AIChatDemo,
  AIChatHeader,
  AIChatAvatar,
  AIChatHeaderInfo,
  AIChatName,
  AIChatStatus,
  AIChatMessages,
  AIChatMessage,
  AIChatInputBar,
  AIChatInputField,
  AIChatSendBtn,
  // Pricing
  PricingSection,
  PricingInner,
  PricingGrid,
  PriceCard,
  FeaturedBadge,
  PlanName,
  PriceAmount,
  PriceNumber,
  PricePer,
  PriceSub,
  PriceDivider,
  PriceFeatureList,
  PriceFeatureItem,
  // Testimonials
  TestimonialsSection,
  TestimonialsGrid,
  TestiCard,
  TestiStars,
  TestiText,
  TestiAuthor,
  TestiAvatar,
  TestiName,
  TestiGym,
  // CTA
  CTASection,
  CTATitle,
  CTASubtitle,
  CTAButtons,
  CTAButtonWhite,
  CTAButtonOutline,
  // Footer
  FooterSection,
  FooterInner,
  FooterTop,
  FooterBrandName,
  FooterBrandDesc,
  FooterColTitle,
  FooterLink,
  FooterBottom,
  FooterCopy,
  FooterBadges,
  FooterBadge,
} from './Landing.styled';

// ─── Data ─────────────────────────────────────────────────────────────────────

const FEATURES = [
  { icon: '👥', title: 'Member Management', text: 'Track member profiles, memberships, and history in one place.' },
  { icon: '📋', title: 'Smart Attendance', text: 'Real-time check-ins via QR, RFID, or manual entry with instant insights.' },
  { icon: '🏋️', title: 'Workout Plans', text: 'Create and assign personalized plans with detailed exercise tracking.' },
  { icon: '🤖', title: 'AI Assistant', text: 'AI-powered insights on churn risk, peak hours, and revenue forecasting.' },
  { icon: '📊', title: 'Analytics Dashboard', text: 'Rich dashboards with KPIs, trends, and actionable recommendations.' },
  { icon: '💳', title: 'Billing & Plans', text: 'Flexible subscription tiers with automated renewal and payment tracking.' },
];

const GYMS = [
  'IronCore Gym',
  'FitZone Imphal',
  'PowerHouse Studios',
  'NorthEast Fitness',
  'PeakPerform Club',
  'Flex Athletics',
];

const STEPS = [
  { num: '1', title: 'Create your gym', desc: 'Sign up and set up your gym profile with name, plans, and trainer accounts in minutes.' },
  { num: '2', title: 'Add your members', desc: 'Import or add members manually. Assign membership plans and trainer pairings.' },
  { num: '3', title: 'Track operations', desc: 'Mark attendance, monitor plan expirations, and let the AI handle workout planning.' },
  { num: '4', title: 'Grow your gym', desc: 'Use insights and AI-generated reminders to retain members and grow revenue.' },
];

const AI_FEATURES = [
  { icon: '💬', title: 'AI fitness chatbot', desc: 'Members ask anything — workout tips, diet advice, injury recovery — and get expert answers instantly.' },
  { icon: '🏋️', title: 'Personalised workout plans', desc: 'Fill in age, weight, goal, and fitness level — Claude generates a complete 4-week plan with daily workouts and nutrition.' },
  { icon: '📩', title: 'Smart renewal messages', desc: 'AI writes personalised WhatsApp/email renewal reminders for each member automatically.' },
];

const AI_CHAT_MESSAGES = [
  { isUser: false, text: '👋 Hi! I\'m your GymFlow AI assistant. Ask me anything about fitness, diet, or workouts!' },
  { isUser: true,  text: 'What\'s the best workout for weight loss?' },
  { isUser: false, text: 'For weight loss, combine HIIT cardio 3x/week, strength training 3x/week, and a 300–500 kcal/day deficit. Want me to generate a personalised 4-week plan?' },
  { isUser: true,  text: 'Yes! Generate my plan' },
  { isUser: false, text: '✨ Generating your personalised plan now...' },
];

const PLANS = [
  {
    name: 'Starter', price: '₹999', per: '/month',
    sub: 'Perfect for small gyms (up to 50 members)',
    featured: false,
    features: [
      { text: 'Up to 50 members',     included: true  },
      { text: 'Admin dashboard',       included: true  },
      { text: 'Attendance tracking',   included: true  },
      { text: 'Membership plans',      included: true  },
      { text: 'AI features',           included: false },
      { text: 'Mobile app',            included: false },
    ],
    cta: 'Get started free',
  },
  {
    name: 'Professional', price: '₹2,499', per: '/month',
    sub: 'For growing gyms (up to 250 members)',
    featured: true,
    features: [
      { text: 'Up to 250 members',          included: true  },
      { text: 'Everything in Starter',       included: true  },
      { text: 'AI chatbot + workout plans',  included: true  },
      { text: 'Mobile app for members',      included: true  },
      { text: 'Trainer management',          included: true  },
      { text: 'Custom branding',             included: false },
    ],
    cta: 'Start 14-day free trial',
  },
  {
    name: 'Enterprise', price: '₹5,999', per: '/month',
    sub: 'For large gyms & chains (unlimited)',
    featured: false,
    features: [
      { text: 'Unlimited members',        included: true },
      { text: 'Everything in Pro',         included: true },
      { text: 'Custom branding',           included: true },
      { text: 'Multiple gym locations',    included: true },
      { text: 'Priority support',          included: true },
      { text: 'API access',                included: true },
    ],
    cta: 'Contact sales',
  },
];

const TESTIMONIALS = [
  {
    stars: 5,
    text: 'GymFlow completely transformed how we manage our 180-member gym. The AI workout plan generator alone saves our trainers 3 hours every day.',
    initials: 'RS', name: 'Rajesh Singh', gym: 'IronCore Gym, Imphal',
  },
  {
    stars: 5,
    text: 'The attendance tracking is seamless. Members love checking in from the app, and I can see who is at risk of dropping out before it happens.',
    initials: 'PK', name: 'Priya Khanna', gym: 'FitZone Studio, Guwahati',
  },
  {
    stars: 5,
    text: 'Setup took 15 minutes. Within a week our renewal rate went up 23% because of the automated reminders. This pays for itself instantly.',
    initials: 'AM', name: 'Arjun Mehta', gym: 'PowerHouse Club, Delhi',
  },
];

const FOOTER_LINKS = {
  Product: ['Features', 'Pricing', 'API Docs', 'Changelog'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
  Legal:   ['Privacy policy', 'Terms of service', 'Cookie policy'],
};

const TECH_BADGES = ['Spring Boot 3.2', 'React 19', 'Claude AI'];

// ─── Component ────────────────────────────────────────────────────────────────

const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <LandingWrapper>
      {/* 1 ── Nav */}
      <LandingNav
        onLogin={() => navigate(ROUTES.LOGIN)}
        onRegister={() => navigate(ROUTES.REGISTER)}
      />

      {/* 2 ── Hero */}
      <HeroSection>
        <HeroBadge>✨ The Future of Gym Management</HeroBadge>
        <HeroTitle>
          Run Your Gym Smarter<br />
          with <span>GymFlow</span>
        </HeroTitle>
        <HeroSubtitle>
          All-in-one gym management platform with AI-powered insights, real-time attendance,
          and personalized workout plans — built for modern fitness businesses.
        </HeroSubtitle>
        <HeroCTA>
          <Button variant="primary" size="lg" onClick={() => navigate(ROUTES.REGISTER)}>
            Start Free Trial
          </Button>
          <Button variant="outline" size="lg" onClick={() => navigate(ROUTES.LOGIN)}>
            Sign In
          </Button>
        </HeroCTA>
      </HeroSection>

      {/* 3 ── Logos bar */}
      <LogosBar>
        <LogosLabel>Trusted by gym owners across India</LogosLabel>
        <LogosRow>
          {GYMS.map((gym) => (
            <LogoItem key={gym}>{gym}</LogoItem>
          ))}
        </LogosRow>
      </LogosBar>

      {/* 4 ── Features */}
      <FeaturesSection id="features">
        <SectionEyebrow>✦ Everything you need</SectionEyebrow>
        <SectionTitle>Everything You Need</SectionTitle>
        <SectionSubtitle>
          Powerful tools designed specifically for gym owners and their teams.
        </SectionSubtitle>
        <FeatureGrid>
          {FEATURES.map((f) => (
            <FeatureCard key={f.title}>
              <FeatureIcon aria-hidden="true">{f.icon}</FeatureIcon>
              <FeatureTitle>{f.title}</FeatureTitle>
              <FeatureText>{f.text}</FeatureText>
            </FeatureCard>
          ))}
        </FeatureGrid>
      </FeaturesSection>

      {/* 5 ── How it works */}
      <HowSection id="howitworks">
        <HowInner>
          <SectionEyebrow>✦ Simple setup</SectionEyebrow>
          <SectionTitle>Up and running in minutes</SectionTitle>
          <SectionSubtitle>
            No technical knowledge required. GymFlow is built for gym owners, not developers.
          </SectionSubtitle>
          <StepsGrid>
            {STEPS.map((step) => (
              <StepBox key={step.num}>
                <StepNumber>{step.num}</StepNumber>
                <StepTitle>{step.title}</StepTitle>
                <StepDesc>{step.desc}</StepDesc>
              </StepBox>
            ))}
          </StepsGrid>
        </HowInner>
      </HowSection>

      {/* 6 ── AI section */}
      <AISection>
        <SectionEyebrow>✦ AI-powered features</SectionEyebrow>
        <SectionTitle>Your gym's AI-powered co-pilot</SectionTitle>
        <SectionSubtitle>
          Claude AI is embedded throughout GymFlow — helping trainers, members, and owners every day.
        </SectionSubtitle>
        <AIInner>
          {/* Left — feature list */}
          <AIFeaturesList>
            {AI_FEATURES.map((f) => (
              <AIFeatureItem key={f.title}>
                <AIFeatureIconBox aria-hidden="true">{f.icon}</AIFeatureIconBox>
                <AIFeatureContent>
                  <AIFeatureTitle>{f.title}</AIFeatureTitle>
                  <AIFeatureDesc>{f.desc}</AIFeatureDesc>
                </AIFeatureContent>
              </AIFeatureItem>
            ))}
          </AIFeaturesList>

          {/* Right — static chat demo */}
          <AIChatDemo>
            <AIChatHeader>
              <AIChatAvatar aria-hidden="true">🤖</AIChatAvatar>
              <AIChatHeaderInfo>
                <AIChatName>GymFlow AI</AIChatName>
                <AIChatStatus>● Online — powered by Claude</AIChatStatus>
              </AIChatHeaderInfo>
            </AIChatHeader>
            <AIChatMessages>
              {AI_CHAT_MESSAGES.map((msg, i) => (
                <AIChatMessage key={i} $isUser={msg.isUser}>
                  {msg.text}
                </AIChatMessage>
              ))}
            </AIChatMessages>
            <AIChatInputBar>
              <AIChatInputField>Ask about workouts, nutrition, plans…</AIChatInputField>
              <AIChatSendBtn aria-label="Send" type="button">➤</AIChatSendBtn>
            </AIChatInputBar>
          </AIChatDemo>
        </AIInner>
      </AISection>

      {/* 7 ── Pricing */}
      <PricingSection id="pricing">
        <PricingInner>
          <SectionEyebrow>✦ Simple pricing</SectionEyebrow>
          <SectionTitle>Plans that grow with you</SectionTitle>
          <SectionSubtitle>
            Start free, upgrade when you're ready. No hidden fees, cancel anytime.
          </SectionSubtitle>
          <PricingGrid>
            {PLANS.map((plan) => (
              <PriceCard key={plan.name} $featured={plan.featured}>
                {plan.featured && <FeaturedBadge>Most popular</FeaturedBadge>}
                <PlanName>{plan.name}</PlanName>
                <PriceAmount>
                  <PriceNumber>{plan.price}</PriceNumber>
                  <PricePer>{plan.per}</PricePer>
                </PriceAmount>
                <PriceSub>{plan.sub}</PriceSub>
                <PriceDivider />
                <PriceFeatureList>
                  {plan.features.map((f) => (
                    <PriceFeatureItem key={f.text} $included={f.included}>
                      {f.text}
                    </PriceFeatureItem>
                  ))}
                </PriceFeatureList>
                <Button
                  variant={plan.featured ? 'primary' : 'secondary'}
                  isFullWidth
                  onClick={() => navigate(plan.name === 'Enterprise' ? '#' : ROUTES.REGISTER)}
                >
                  {plan.cta}
                </Button>
              </PriceCard>
            ))}
          </PricingGrid>
        </PricingInner>
      </PricingSection>

      {/* 8 ── Testimonials */}
      <TestimonialsSection id="testimonials">
        <SectionEyebrow>✦ What gym owners say</SectionEyebrow>
        <SectionTitle>Loved by gym owners across India</SectionTitle>
        <SectionSubtitle>
          Real results from real gym owners who switched to GymFlow.
        </SectionSubtitle>
        <TestimonialsGrid>
          {TESTIMONIALS.map((t) => (
            <TestiCard key={t.name}>
              <TestiStars>{'★'.repeat(t.stars)}</TestiStars>
              <TestiText>{t.text}</TestiText>
              <TestiAuthor>
                <TestiAvatar>{t.initials}</TestiAvatar>
                <div>
                  <TestiName>{t.name}</TestiName>
                  <TestiGym>{t.gym}</TestiGym>
                </div>
              </TestiAuthor>
            </TestiCard>
          ))}
        </TestimonialsGrid>
      </TestimonialsSection>

      {/* 9 ── CTA Banner */}
      <CTASection>
        <CTATitle>Ready to transform your gym?</CTATitle>
        <CTASubtitle>
          Join hundreds of gym owners already using GymFlow to save time, retain more members,
          and grow their revenue with the power of AI.
        </CTASubtitle>
        <CTAButtons>
          <CTAButtonWhite onClick={() => navigate(ROUTES.REGISTER)}>
            Start free 14-day trial
          </CTAButtonWhite>
          <CTAButtonOutline onClick={() => navigate(ROUTES.DASHBOARD)}>
            View demo
          </CTAButtonOutline>
        </CTAButtons>
      </CTASection>

      {/* 10 ── Footer */}
      <FooterSection>
        <FooterInner>
          <FooterTop>
            {/* Brand */}
            <div>
              <FooterBrandName>🔥 GymFlow</FooterBrandName>
              <FooterBrandDesc>
                The AI-powered gym management platform built for modern fitness businesses across India.
              </FooterBrandDesc>
            </div>
            {/* Link columns */}
            {(Object.entries(FOOTER_LINKS) as [string, string[]][]).map(([col, links]) => (
              <div key={col}>
                <FooterColTitle>{col}</FooterColTitle>
                {links.map((link) => (
                  <FooterLink key={link} href="#">{link}</FooterLink>
                ))}
              </div>
            ))}
          </FooterTop>
          <FooterBottom>
            <FooterCopy>© {new Date().getFullYear()} GymFlow. All rights reserved.</FooterCopy>
            <FooterBadges>
              {TECH_BADGES.map((b) => (
                <FooterBadge key={b}>{b}</FooterBadge>
              ))}
            </FooterBadges>
          </FooterBottom>
        </FooterInner>
      </FooterSection>
    </LandingWrapper>
  );
};

export default Landing;
