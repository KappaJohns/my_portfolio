import {
  Box,
  Container,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import {
  IconArrowRight,
  IconBriefcase,
  IconMail,
  IconUser,
} from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { PROFILE, QUICK_CARDS, type QuickCard } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenContact: () => void;
}

function renderQuickCardIcon(type: QuickCard['iconType']) {
  switch (type) {
    case 'work':
      return <IconBriefcase size={24} stroke={1.65} color="#1d1d1d" />;
    case 'about':
      return <IconUser size={24} stroke={1.65} color="#1d1d1d" />;
    case 'contact':
      return <IconMail size={24} stroke={1.65} color="#1d1d1d" />;
  }
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const handleCardAction = (card: QuickCard) => {
    if (card.id === 'contact') {
      onOpenContact();
      return;
    }
    const target = document.querySelector(card.href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box id="home" component="section" style={{ position: 'relative' }}>
      {/* Pastel Lavender Upper Band */}
      <Box
        style={{
          backgroundColor: 'var(--lavender)',
          borderBottom: '1.5px solid #1d1d1d',
          paddingTop: 'clamp(7.5rem, 13vw, 10.5rem)',
          paddingBottom: 'clamp(7.5rem, 11vw, 9.5rem)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container size="lg" px="md" style={{ position: 'relative' }}>
          {/* Floating Doodle 1: Top-Left Tilted Sky Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12, rotate: -7 }}
            animate={{ opacity: 1, y: 0, rotate: -7 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            style={{
              position: 'absolute',
              top: -28,
              left: 16,
              zIndex: 2,
            }}
            className="hero-doodle"
          >
            <Box
              visibleFrom="md"
              style={{
                backgroundColor: 'var(--sky)',
                border: '1.5px solid #1d1d1d',
                borderRadius: 999,
                padding: '6px 16px',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: '#1d1d1d',
                boxShadow: '0 2px 0 0 #1d1d1d',
              }}
            >
              ✦ Software Engineering
            </Box>
          </motion.div>

          {/* Floating Doodle 2: Top-Right Hand-Drawn Coffee Cup SVG */}
          <motion.div
            initial={{ opacity: 0, y: -10, rotate: 8 }}
            animate={{ opacity: 1, y: 0, rotate: 8 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            style={{
              position: 'absolute',
              top: -20,
              right: 28,
              zIndex: 2,
            }}
          >
            <Box visibleFrom="md" aria-hidden="true">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                <path
                  d="M18 22H44L41 52C40.7 54.5 38.6 56 36.1 56H25.9C23.4 56 21.3 54.5 21 52L18 22Z"
                  fill="#ffffff"
                  stroke="#1d1d1d"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 34H42L40.8 46H21.2L20 34Z"
                  fill="#ffe7a9"
                  stroke="#1d1d1d"
                  strokeWidth="1.8"
                />
                <path
                  d="M15 22H47C47 18.5 44.5 16 41 16H21C17.5 16 15 18.5 15 22Z"
                  fill="#fabfc9"
                  stroke="#1d1d1d"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M35 16L39 6"
                  stroke="#1d1d1d"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </Box>
          </motion.div>

          {/* Floating Doodle 3: Bottom-Left Code Brackets SVG */}
          <motion.div
            initial={{ opacity: 0, x: -12, rotate: -10 }}
            animate={{ opacity: 1, x: 0, rotate: -10 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            style={{
              position: 'absolute',
              bottom: -14,
              left: 36,
              zIndex: 2,
            }}
          >
            <Box visibleFrom="md" aria-hidden="true">
              <svg width="72" height="54" viewBox="0 0 72 54" fill="none">
                <rect
                  x="4"
                  y="6"
                  width="64"
                  height="42"
                  rx="12"
                  fill="#dbf5f0"
                  stroke="#1d1d1d"
                  strokeWidth="2"
                />
                <path
                  d="M25 20L17 27L25 34M47 20L55 27L47 34M39 18L33 36"
                  stroke="#1d1d1d"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Box>
          </motion.div>

          {/* Floating Doodle 4: Bottom-Right Tilted Pink Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12, rotate: 6 }}
            animate={{ opacity: 1, y: 0, rotate: 6 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            style={{
              position: 'absolute',
              bottom: -10,
              right: 20,
              zIndex: 2,
            }}
          >
            <Box
              visibleFrom="md"
              style={{
                backgroundColor: 'var(--pink)',
                border: '1.5px solid #1d1d1d',
                borderRadius: 999,
                padding: '6px 16px',
                fontWeight: 600,
                fontSize: '0.85rem',
                color: '#1d1d1d',
                boxShadow: '0 2px 0 0 #1d1d1d',
              }}
            >
              ⚡ Full-Stack & Cloud
            </Box>
          </motion.div>

          {/* Main Centered Hero Headline with Inline Circular Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Stack align="center" gap="lg" style={{ textAlign: 'center' }}>
              <Title
                order={1}
                style={{
                  maxWidth: 960,
                  letterSpacing: '-0.035em',
                  color: '#1d1d1d',
                  fontWeight: 800,
                }}
              >
                Hello!{' '}
                <Box
                  component="span"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    width: 'clamp(58px, 7.2vw, 94px)',
                    height: 'clamp(58px, 7.2vw, 94px)',
                    borderRadius: '50%',
                    backgroundColor: 'var(--pink-accent)',
                    border: '2px solid #1d1d1d',
                    overflow: 'hidden',
                    verticalAlign: 'middle',
                    margin: '0 6px 8px',
                    boxShadow: '0 3px 0 0 #1d1d1d',
                  }}
                >
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      transform: 'scale(1.12) translateY(4px)',
                    }}
                  />
                </Box>{' '}
                I&apos;m {PROFILE.shortName},
                <br />a software engineer.
              </Title>

              <Text
                size="xl"
                c="var(--ink-muted)"
                maw={680}
                lh={1.6}
                fw={400}
              >
                {PROFILE.tagline}{' '}
                {PROFILE.highlights.map((tech, idx) => (
                  <span key={tech}>
                    <Text component="strong" fw={700} c="#1d1d1d">
                      {tech}
                    </Text>
                    {idx < PROFILE.highlights.length - 2
                      ? ', '
                      : idx === PROFILE.highlights.length - 2
                        ? ', and '
                        : '.'}
                  </span>
                ))}
              </Text>
            </Stack>
          </motion.div>
        </Container>
      </Box>

      {/* Overlapping Bottom-Edge Quick-Jump Card Row */}
      <Container
        size="lg"
        px="md"
        style={{
          marginTop: '-4.75rem',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          {QUICK_CARDS.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 * (index + 1) }}
              whileHover={{ y: -6 }}
            >
              <Paper
                p="xl"
                radius={22}
                h="100%"
                style={{
                  border: '1.5px solid #1d1d1d',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 4px 0 0 #1d1d1d',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 20,
                }}
              >
                <Stack gap="sm" align="center" style={{ textAlign: 'center' }}>
                  <Box
                    style={{
                      width: 54,
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: card.accentBg,
                      border: '1.5px solid #1d1d1d',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {renderQuickCardIcon(card.iconType)}
                  </Box>

                  <Title
                    order={3}
                    style={{
                      letterSpacing: '-0.02em',
                      color: '#1d1d1d',
                    }}
                  >
                    {card.title}
                  </Title>

                  <Text size="sm" c="var(--ink-muted)" lh={1.55}>
                    {card.description}
                  </Text>
                </Stack>

                <Box style={{ display: 'flex', justifyContent: 'center' }}>
                  <UnstyledButton
                    onClick={() => handleCardAction(card)}
                    aria-label={`Go to ${card.title}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 64,
                      height: 36,
                      borderRadius: 999,
                      backgroundColor: card.accentBg,
                      border: '1.5px solid #1d1d1d',
                      boxShadow: '0 2px 0 0 #1d1d1d',
                      transition: 'transform 0.18s ease',
                    }}
                  >
                    <IconArrowRight size={18} stroke={2} color="#1d1d1d" />
                  </UnstyledButton>
                </Box>
              </Paper>
            </motion.div>
          ))}
        </SimpleGrid>
      </Container>
    </Box>
  );
}
