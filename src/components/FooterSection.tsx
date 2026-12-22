import {
  Anchor,
  Box,
  Button,
  Container,
  Divider,
  Group,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconArrowUpRight } from '@tabler/icons-react';
import { PROFILE } from '../data/portfolioData';
import { RollText } from './RollText';
import { RotatingStamp } from './RotatingStamp';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export function FooterSection({ onOpenContact }: FooterSectionProps) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      style={{
        backgroundColor: '#1d1d1d',
        color: '#ffffff',
        position: 'relative',
        paddingTop: 'clamp(5rem, 9vw, 7.5rem)',
        paddingBottom: 36,
      }}
    >
      {/* Overlapping Rotating Yellow Stamp on Top-Right Boundary */}
      <Container size="lg" px="md" style={{ position: 'relative' }}>
        <Box
          visibleFrom="sm"
          style={{
            position: 'absolute',
            top: 'calc(-1 * clamp(5rem, 9vw, 7.5rem) - 64px)',
            right: 24,
            zIndex: 10,
          }}
        >
          <RotatingStamp
            size={128}
            bgColor="#ffe7a9"
            text="LET'S WORK TOGETHER • GET IN TOUCH • "
            onClick={onOpenContact}
          />
        </Box>

        <Stack align="center" gap="lg" ta="center" pb={{ base: 56, md: 76 }}>
          {/* Speech Bubble Doodle */}
          <Box
            aria-hidden="true"
            style={{
              width: 64,
              height: 46,
              borderRadius: 16,
              backgroundColor: '#ffe7a9',
              border: '1.5px solid #ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
            }}
          >
            <Box w={7} h={7} style={{ borderRadius: '50%', background: '#1d1d1d' }} />
            <Box w={7} h={7} style={{ borderRadius: '50%', background: '#1d1d1d' }} />
            <Box w={7} h={7} style={{ borderRadius: '50%', background: '#1d1d1d' }} />
          </Box>

          <Title
            order={2}
            style={{
              color: '#ffffff',
              fontSize: 'clamp(2.25rem, 5.2vw, 4rem)',
              letterSpacing: '-0.035em',
              maxWidth: 740,
            }}
          >
            Let&apos;s talk about your next project.
          </Title>

          <Text size="lg" c="gray.4" maw={540} lh={1.6}>
            Whether you&apos;re hiring a software engineer or collaborating on a
            new build, I&apos;d love to hear from you.
          </Text>

          <Group gap="lg" align="center" justify="center" mt="sm" wrap="wrap">
            <Button
              size="lg"
              radius={14}
              className="meeko-btn-dark roll-trigger"
              onClick={onOpenContact}
              rightSection={<IconArrowUpRight size={19} stroke={2} />}
            >
              <RollText>Get in Touch</RollText>
            </Button>

            <Group gap={8} align="center">
              <svg
                width="36"
                height="24"
                viewBox="0 0 36 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M34 18C24 20 14 16 5 8M5 8L12 7M5 8L7 15"
                  stroke="#ffe7a9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <Text
                className="handwritten"
                fz="1.45rem"
                c="#ffe7a9"
                style={{ transform: 'rotate(-5deg)' }}
              >
                and make it real together
              </Text>
            </Group>
          </Group>
        </Stack>

        <Divider color="rgba(255, 255, 255, 0.2)" mb="lg" />

        <Group justify="space-between" align="center" wrap="wrap" gap="md">
          <Text size="sm" c="gray.4">
            © {new Date().getFullYear()} {PROFILE.name}. Built with React,
            TypeScript &amp; Mantine.
          </Text>

          <Group gap="lg">
            <Anchor
              href="#projects"
              c="gray.3"
              size="sm"
              underline="hover"
              onClick={e => {
                e.preventDefault();
                scrollTo('#projects');
              }}
            >
              Projects
            </Anchor>
            <Anchor
              href="#experience"
              c="gray.3"
              size="sm"
              underline="hover"
              onClick={e => {
                e.preventDefault();
                scrollTo('#experience');
              }}
            >
              Experience
            </Anchor>
            <Anchor
              href="#about"
              c="gray.3"
              size="sm"
              underline="hover"
              onClick={e => {
                e.preventDefault();
                scrollTo('#about');
              }}
            >
              About
            </Anchor>
            {PROFILE.socials.map(social => (
              <Anchor
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                c="gray.3"
                size="sm"
                underline="hover"
              >
                {social.label}
              </Anchor>
            ))}
          </Group>
        </Group>
      </Container>
    </Box>
  );
}
