import { Box, Container, Group, Paper, Stack, Text, Title } from '@mantine/core';
import {
  IconCloud,
  IconCode,
  IconEye,
  IconNetwork,
  IconRocket,
  IconTerminal2,
  IconUsers,
} from '@tabler/icons-react';
import { motion } from 'framer-motion';
import { CAPABILITIES, type CapabilityPill } from '../data/portfolioData';

function renderCapabilityIcon(icon: CapabilityPill['icon']) {
  const props = { size: 18, stroke: 1.85, color: '#1d1d1d' };
  switch (icon) {
    case 'code':
      return <IconCode {...props} />;
    case 'cloud':
      return <IconCloud {...props} />;
    case 'network':
      return <IconNetwork {...props} />;
    case 'eye':
      return <IconEye {...props} />;
    case 'terminal':
      return <IconTerminal2 {...props} />;
    case 'users':
      return <IconUsers {...props} />;
    case 'rocket':
      return <IconRocket {...props} />;
  }
}

export function CapabilitiesSection() {
  return (
    <Box
      id="capabilities"
      component="section"
      pt={{ base: 24, md: 40 }}
      pb={{ base: 96, md: 132 }}
      style={{ backgroundColor: '#ffffff' }}
    >
      <Container size="md" px="md">
        <Stack align="center" gap="sm" mb={44} ta="center">
          <Title
            order={2}
            style={{
              letterSpacing: '-0.03em',
              color: '#1d1d1d',
            }}
          >
            My capabilities
          </Title>
          <Text size="lg" c="var(--ink-muted)" maw={580} lh={1.6}>
            The engineering skills I bring to build{' '}
            <Text component="strong" fw={700} c="#1d1d1d">
              scalable systems
            </Text>{' '}
            and{' '}
            <Text component="strong" fw={700} c="#1d1d1d">
              thoughtful user experiences
            </Text>
            .
          </Text>
        </Stack>

        <Group justify="center" gap="md">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -3 }}
            >
              <Paper
                px={24}
                py={14}
                radius={999}
                style={{
                  border: '1.5px solid #1d1d1d',
                  backgroundColor: '#ffffff',
                  boxShadow: '0 3px 0 0 #1d1d1d',
                }}
              >
                <Group gap="sm" wrap="nowrap">
                  <Box
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      backgroundColor: cap.accentBg,
                      border: '1.5px solid #1d1d1d',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    {renderCapabilityIcon(cap.icon)}
                  </Box>
                  <Text fw={700} size="md" c="#1d1d1d">
                    {cap.label}
                  </Text>
                </Group>
              </Paper>
            </motion.div>
          ))}
        </Group>
      </Container>
    </Box>
  );
}
