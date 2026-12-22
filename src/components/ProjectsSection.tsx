import {
  Badge,
  Box,
  Button,
  Container,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconArrowUpRight, IconBrandGithub } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';
import { RollText } from './RollText';

export function ProjectsSection() {
  const githubProfile =
    PROFILE.socials.find(s => s.icon === 'github')?.href ??
    'https://github.com/KappaJohns';

  return (
    <Box
      id="projects"
      component="section"
      py={{ base: 72, md: 112 }}
      style={{ backgroundColor: '#ffffff' }}
    >
      <Container size="lg" px="md">
        <Stack align="center" gap="sm" mb={{ base: 44, md: 60 }} ta="center">
          <Title
            order={2}
            style={{
              letterSpacing: '-0.03em',
              color: '#1d1d1d',
            }}
          >
            My selected works
          </Title>
          <Text size="lg" c="var(--ink-muted)" maw={620} lh={1.6}>
            A curated look at the{' '}
            <Text component="strong" fw={700} c="#1d1d1d">
              systems
            </Text>
            ,{' '}
            <Text component="strong" fw={700} c="#1d1d1d">
              computer vision pipelines
            </Text>
            ,{' '}
            <Text component="strong" fw={700} c="#1d1d1d">
              compilers
            </Text>
            , and{' '}
            <Text component="strong" fw={700} c="#1d1d1d">
              web experiences
            </Text>{' '}
            I&apos;ve engineered.
          </Text>
        </Stack>

        <Stack gap={36}>
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Paper
                radius={24}
                style={{
                  border: '1.5px solid #1d1d1d',
                  overflow: 'hidden',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 5px 0 0 #1d1d1d',
                }}
              >
                {/* Pastel Preview Frame */}
                <Box
                  p={{ base: 'lg', sm: 36, md: 48 }}
                  style={{
                    backgroundColor: project.frameBg,
                  }}
                >
                  <Box maw={820} mx="auto">
                    <ProjectMockup type={project.mockupType} />
                  </Box>
                </Box>

                <Divider color="#1d1d1d" size={1.5} />

                {/* White Card Body */}
                <Box p={{ base: 'lg', sm: 32, md: 40 }}>
                  <Group
                    justify="space-between"
                    align="flex-start"
                    gap="md"
                    wrap="wrap"
                  >
                    <Stack gap={8} style={{ flex: '1 1 420px' }}>
                      <Text
                        size="xs"
                        fw={700}
                        tt="uppercase"
                        c="var(--ink-muted)"
                        style={{ letterSpacing: '0.1em' }}
                      >
                        {project.category}
                      </Text>

                      <Title
                        order={3}
                        style={{
                          fontSize: 'clamp(1.5rem, 2.6vw, 2rem)',
                          letterSpacing: '-0.025em',
                          color: '#1d1d1d',
                        }}
                      >
                        {project.title}
                      </Title>

                      <Text size="md" c="var(--ink-muted)" lh={1.65} maw={680}>
                        {project.description}
                      </Text>

                      <Group gap="xs" mt={6}>
                        {project.tags.map(tag => (
                          <Badge
                            key={tag}
                            radius="xl"
                            size="md"
                            fw={600}
                            style={{
                              backgroundColor: project.frameBg,
                              color: '#1d1d1d',
                              border: '1px solid #1d1d1d',
                              textTransform: 'none',
                            }}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </Group>
                    </Stack>

                    {project.repoUrl ? (
                      <Button
                        component="a"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        size="md"
                        radius={12}
                        className="meeko-btn roll-trigger"
                        rightSection={<IconArrowUpRight size={18} stroke={2} />}
                      >
                        <RollText>View Repository</RollText>
                      </Button>
                    ) : (
                      <Badge
                        size="lg"
                        radius={12}
                        py={14}
                        px={16}
                        style={{
                          backgroundColor: '#f7f7f7',
                          color: '#1d1d1d',
                          border: '1.5px solid #1d1d1d',
                          textTransform: 'none',
                        }}
                      >
                        Academic Coursework
                      </Badge>
                    )}
                  </Group>
                </Box>
              </Paper>
            </motion.div>
          ))}
        </Stack>

        {/* Bottom Prompt */}
        <Stack align="center" gap="md" mt={56} ta="center">
          <Text size="lg" fw={600} c="#1d1d1d">
            Want to explore more code and repositories?
          </Text>
          <Button
            component="a"
            href={githubProfile}
            target="_blank"
            rel="noreferrer"
            size="lg"
            radius={14}
            className="meeko-btn roll-trigger"
            leftSection={<IconBrandGithub size={20} stroke={1.8} />}
          >
            <RollText>See All on GitHub</RollText>
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
