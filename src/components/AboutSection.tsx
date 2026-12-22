import {
  Box,
  Container,
  Grid,
  Group,
  Image,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import {
  IconAward,
  IconCalculator,
  IconCode,
  IconLeaf,
  IconSchool,
} from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { EDUCATION, PROFILE, SKILLS } from '../data/portfolioData';
import { RotatingStamp } from './RotatingStamp';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <Box
      id="about"
      component="section"
      py={{ base: 76, md: 112 }}
      style={{ backgroundColor: '#ffffff' }}
    >
      <Container size="lg" px="md">
        <Grid gutter={{ base: 44, md: 64 }} align="center">
          {/* Left Column: Cloud-Framed Portrait + Washi Tape + Rotating Stamp */}
          <Grid.Col span={{ base: 12, md: 5 }}>
            <Box
              mx="auto"
              maw={410}
              style={{ position: 'relative', paddingTop: 18, paddingBottom: 24 }}
            >
              {/* Washi Tape Doodle on Top */}
              <Box
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%) rotate(-4deg)',
                  width: 116,
                  height: 34,
                  background:
                    'repeating-linear-gradient(45deg, #ffe3fb, #ffe3fb 8px, #ffffff 8px, #ffffff 16px)',
                  border: '1.5px solid #1d1d1d',
                  borderRadius: 6,
                  zIndex: 4,
                  boxShadow: '0 2px 0 0 rgba(29, 29, 29, 0.2)',
                }}
              />

              {/* Butter-Yellow Rounded Scallop-Inspired Frame */}
              <Paper
                radius={42}
                style={{
                  border: '1.5px solid #1d1d1d',
                  backgroundColor: 'var(--yellow)',
                  boxShadow: '0 6px 0 0 #1d1d1d',
                  overflow: 'hidden',
                  aspectRatio: '4 / 4.4',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                {/* Decorative Subtle Grid Lines inside frame */}
                <Box
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage:
                      'radial-gradient(rgba(29,29,29,0.12) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />
                <Image
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  fit="contain"
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    maxHeight: '94%',
                    width: 'auto',
                    transform: 'translateY(6px)',
                  }}
                />
              </Paper>

              {/* Overlapping Rotating Stamp Badge */}
              <Box
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: -14,
                  zIndex: 5,
                }}
              >
                <RotatingStamp
                  size={122}
                  bgColor="#e3f2ff"
                  onClick={onOpenContact}
                />
              </Box>
            </Box>
          </Grid.Col>

          {/* Right Column: Bio + Education Card + Pastel Skills Progress Grid */}
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Title
                order={2}
                style={{
                  letterSpacing: '-0.03em',
                  color: '#1d1d1d',
                }}
              >
                Hey! That&apos;s me.
              </Title>

              <Text size="md" c="var(--ink-muted)" lh={1.7}>
                I&apos;m{' '}
                <Text component="strong" fw={700} c="#1d1d1d">
                  Johnny Chiu
                </Text>
                , a software development engineer with a strong foundation in
                both Computer Science and Mathematics. I enjoy solving complex
                engineering problems — whether building cloud-native services on
                AWS, designing responsive web interfaces, or diving deep into
                systems and algorithms.
              </Text>

              {/* University of Maryland Education Card */}
              <Paper
                p="lg"
                radius={20}
                style={{
                  border: '1.5px solid #1d1d1d',
                  backgroundColor: '#f7f7ff',
                  boxShadow: '0 4px 0 0 #1d1d1d',
                }}
              >
                <Group align="flex-start" gap="md" wrap="nowrap">
                  <Box
                    p={10}
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 16,
                      backgroundColor: '#ffffff',
                      border: '1.5px solid #1d1d1d',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Image
                      src={EDUCATION.logo}
                      alt="University of Maryland logo"
                      h={42}
                      w="auto"
                      fit="contain"
                    />
                  </Box>

                  <Stack gap={6} style={{ flex: 1 }}>
                    <Title
                      order={4}
                      style={{ color: '#1d1d1d', letterSpacing: '-0.02em' }}
                    >
                      {EDUCATION.school}
                    </Title>
                    <Group gap="md" wrap="wrap">
                      <Group gap={6}>
                        <IconSchool size={15} stroke={1.8} color="#1d1d1d" />
                        <Text size="xs" fw={600} c="var(--ink-muted)">
                          {EDUCATION.period}
                        </Text>
                      </Group>
                      <Group gap={6}>
                        <IconAward size={15} stroke={1.8} color="#1d1d1d" />
                        <Text size="xs" fw={700} c="#1d1d1d">
                          {EDUCATION.gpa}
                        </Text>
                      </Group>
                    </Group>

                    <Stack gap={4} mt={2}>
                      <Group gap={6} wrap="nowrap">
                        <IconCode size={15} stroke={1.8} color="#1d1d1d" />
                        <Text size="sm" c="#1d1d1d" fw={500}>
                          {EDUCATION.degrees[0]}
                        </Text>
                      </Group>
                      <Group gap={6} wrap="nowrap">
                        <IconCalculator
                          size={15}
                          stroke={1.8}
                          color="#1d1d1d"
                        />
                        <Text size="sm" c="#1d1d1d" fw={500}>
                          {EDUCATION.degrees[1]}
                        </Text>
                      </Group>
                      <Group gap={6} wrap="nowrap">
                        <IconLeaf size={15} stroke={1.8} color="#1d1d1d" />
                        <Text size="xs" c="var(--ink-muted)">
                          {EDUCATION.honors}
                        </Text>
                      </Group>
                    </Stack>
                  </Stack>
                </Group>
              </Paper>

              {/* 2-Column x 3-Row Meeko Pastel Skill Progress Bars */}
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="lg" mt="xs">
                {SKILLS.map((skill, idx) => (
                  <Stack key={skill.name} gap={6}>
                    <Group justify="space-between">
                      <Text size="sm" fw={600} c="#1d1d1d">
                        {skill.name}
                      </Text>
                      <Text size="sm" fw={600} c="var(--ink-muted)">
                        {skill.level}%
                      </Text>
                    </Group>

                    <Box
                      style={{
                        height: 11,
                        borderRadius: 999,
                        border: '1.5px solid #1d1d1d',
                        backgroundColor: '#ffffff',
                        overflow: 'hidden',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.75,
                          delay: idx * 0.07,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{
                          height: '100%',
                          backgroundColor: skill.color,
                          borderRight: '1.5px solid #1d1d1d',
                          borderRadius: '999px 0 0 999px',
                        }}
                      />
                    </Box>
                  </Stack>
                ))}
              </SimpleGrid>
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}
