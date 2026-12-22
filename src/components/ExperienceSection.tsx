import { useState } from 'react';
import {
  ActionIcon,
  Box,
  Button,
  Container,
  Grid,
  Group,
  Image,
  List,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
  UnstyledButton,
} from '@mantine/core';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCornerDownRight,
} from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { EXPERIENCES, STATS } from '../data/portfolioData';
import { RollText } from './RollText';

const HIGHLIGHTS = [
  'AWS & Alexa Skills',
  'Full-Stack Web Dev',
  'CS Mentorship',
  'Systems & Leadership',
];

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeExp = EXPERIENCES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? EXPERIENCES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => (prev === EXPERIENCES.length - 1 ? 0 : prev + 1));
  };

  const peekOne = EXPERIENCES[(activeIndex + 1) % EXPERIENCES.length];
  const peekTwo = EXPERIENCES[(activeIndex + 2) % EXPERIENCES.length];

  return (
    <Box
      id="experience"
      component="section"
      py={{ base: 76, md: 112 }}
      style={{
        backgroundColor: 'var(--lavender)',
        borderTop: '1.5px solid #1d1d1d',
        borderBottom: '1.5px solid #1d1d1d',
      }}
    >
      <Container size="lg" px="md">
        {/* Upper 2-Column Split: Overview + Stacked Experience Card Deck */}
        <Grid gutter={{ base: 40, md: 56 }} align="center">
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Stack gap="lg">
              <Title
                order={2}
                style={{
                  letterSpacing: '-0.03em',
                  color: '#1d1d1d',
                }}
              >
                Experience built on real engineering impact.
              </Title>

              <Text size="md" c="var(--ink-muted)" lh={1.65}>
                From building production{' '}
                <Text component="strong" fw={700} c="#1d1d1d">
                  AWS Lambda &amp; Alexa
                </Text>{' '}
                pipelines at Amazon to developing web tooling at UMD and
                mentoring computer science students.
              </Text>

              <SimpleGrid cols={2} spacing="sm">
                {HIGHLIGHTS.map(item => (
                  <Group key={item} gap={6} wrap="nowrap">
                    <IconCornerDownRight
                      size={16}
                      stroke={2}
                      color="#1d1d1d"
                      style={{ flexShrink: 0 }}
                    />
                    <Text size="sm" fw={600} c="#1d1d1d">
                      {item}
                    </Text>
                  </Group>
                ))}
              </SimpleGrid>

              {/* Step Index Selector Pills */}
              <Group gap={8} mt={4}>
                {EXPERIENCES.map((exp, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <UnstyledButton
                      key={exp.id}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${exp.role} at ${exp.company}`}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 999,
                        border: '1.5px solid #1d1d1d',
                        backgroundColor: selected ? exp.accentBg : '#ffffff',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        color: '#1d1d1d',
                        boxShadow: selected ? '0 2px 0 0 #1d1d1d' : 'none',
                        transition: 'all 0.18s ease',
                      }}
                    >
                      {exp.index}
                    </UnstyledButton>
                  );
                })}
              </Group>

              <Group gap="sm" mt={4}>
                <ActionIcon
                  size={44}
                  radius={12}
                  aria-label="Previous experience"
                  onClick={handlePrev}
                  className="meeko-btn"
                >
                  <IconArrowLeft size={20} stroke={2} />
                </ActionIcon>
                <ActionIcon
                  size={44}
                  radius={12}
                  aria-label="Next experience"
                  onClick={handleNext}
                  className="meeko-btn"
                >
                  <IconArrowRight size={20} stroke={2} />
                </ActionIcon>
                <Button
                  size="md"
                  radius={12}
                  className="meeko-btn roll-trigger"
                  onClick={handleNext}
                >
                  <RollText>Next Role</RollText>
                </Button>
              </Group>
            </Stack>
          </Grid.Col>

          {/* Right Column: Stacked Card Deck with Peeking Pastel Tops */}
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Box style={{ position: 'relative', paddingTop: 36 }}>
              {/* Back Peeking Card 2 */}
              <Box
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 24,
                  right: 24,
                  height: 70,
                  borderRadius: 22,
                  backgroundColor: peekTwo.accentBg,
                  border: '1.5px solid #1d1d1d',
                  zIndex: 1,
                }}
              />
              {/* Back Peeking Card 1 */}
              <Box
                style={{
                  position: 'absolute',
                  top: 16,
                  left: 12,
                  right: 12,
                  height: 70,
                  borderRadius: 22,
                  backgroundColor: peekOne.accentBg,
                  border: '1.5px solid #1d1d1d',
                  zIndex: 2,
                }}
              />

              {/* Active Front Card */}
              <Box style={{ position: 'relative', zIndex: 3 }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeExp.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -14, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Paper
                      p={{ base: 'xl', sm: 36 }}
                      radius={24}
                      style={{
                        border: '1.5px solid #1d1d1d',
                        backgroundColor: '#ffffff',
                        boxShadow: '0 6px 0 0 #1d1d1d',
                        minHeight: 350,
                      }}
                    >
                      <Group justify="space-between" align="center" mb="lg">
                        <Box
                          px="md"
                          py={8}
                          style={{
                            borderRadius: 14,
                            backgroundColor: activeExp.accentBg,
                            border: '1.5px solid #1d1d1d',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            height: 52,
                            minWidth: 110,
                          }}
                        >
                          <Image
                            src={activeExp.logo}
                            alt={activeExp.logoAlt}
                            h={28}
                            w="auto"
                            fit="contain"
                          />
                        </Box>

                        <Text
                          fw={800}
                          fz="1.15rem"
                          c="#1d1d1d"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {activeExp.index}
                        </Text>
                      </Group>

                      <Stack gap={4} mb="md">
                        <Title
                          order={3}
                          style={{
                            letterSpacing: '-0.025em',
                            color: '#1d1d1d',
                          }}
                        >
                          {activeExp.role}
                        </Title>
                        <Group gap="xs" wrap="wrap">
                          <Text fw={700} size="sm" c="#1d1d1d">
                            {activeExp.company}
                          </Text>
                          <Text size="sm" c="var(--ink-muted)">
                            • {activeExp.period}
                          </Text>
                        </Group>
                      </Stack>

                      <List
                        spacing="xs"
                        size="sm"
                        c="var(--ink-muted)"
                        styles={{
                          item: { lineHeight: 1.6 },
                        }}
                      >
                        {activeExp.highlights.map(point => (
                          <List.Item key={point}>{point}</List.Item>
                        ))}
                      </List>
                    </Paper>
                  </motion.div>
                </AnimatePresence>
              </Box>
            </Box>
          </Grid.Col>
        </Grid>

        {/* Lower Centered Stats Pill Band */}
        <Box mt={{ base: 72, md: 96 }}>
          <Stack align="center" gap="xs" mb={40} ta="center">
            <Title
              order={2}
              style={{
                letterSpacing: '-0.03em',
                color: '#1d1d1d',
              }}
            >
              My numbers say it all
            </Title>
            <Text size="md" c="var(--ink-muted)" maw={520}>
              A snapshot of my academic foundation, technical experience, and
              leadership at the University of Maryland and beyond.
            </Text>
          </Stack>

          <Group justify="center" gap="md">
            {STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Paper
                  px={28}
                  py={16}
                  radius={999}
                  style={{
                    border: '1.5px solid #1d1d1d',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 3px 0 0 #1d1d1d',
                  }}
                >
                  <Group gap="md" wrap="nowrap">
                    <span className="hollow-stat-number">{stat.value}</span>
                    <Text
                      size="sm"
                      fw={600}
                      c="#1d1d1d"
                      lh={1.35}
                      style={{ whiteSpace: 'pre-line' }}
                    >
                      {stat.label}
                    </Text>
                  </Group>
                </Paper>
              </motion.div>
            ))}
          </Group>
        </Box>
      </Container>
    </Box>
  );
}
