import {
  ActionIcon,
  Anchor,
  Box,
  Burger,
  Collapse,
  Container,
  Divider,
  Group,
  Paper,
  Stack,
  Text,
  UnstyledButton,
} from '@mantine/core';
import { useDisclosure, useWindowScroll } from '@mantine/hooks';
import {
  IconBrandGithub,
  IconBrandInstagram,
  IconBrandLinkedin,
} from '@tabler/icons-react';
import { PROFILE, type SocialLink } from '../data/portfolioData';
import { RollText } from './RollText';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Capabilities', href: '#capabilities' },
];

function renderSocialIcon(icon: SocialLink['icon']) {
  switch (icon) {
    case 'linkedin':
      return <IconBrandLinkedin size={18} stroke={1.75} />;
    case 'github':
      return <IconBrandGithub size={18} stroke={1.75} />;
    case 'instagram':
      return <IconBrandInstagram size={18} stroke={1.75} />;
  }
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [scroll] = useWindowScroll();
  const [menuOpened, { toggle, close }] = useDisclosure(false);

  const isCompact = scroll.y > 100;

  const handleNavClick = (href: string) => {
    close();
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      component="header"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 200,
        paddingTop: 16,
        paddingBottom: 8,
        pointerEvents: 'none',
      }}
    >
      <Container size="lg" px="md">
        <Paper
          px={{ base: 'md', sm: 'xl' }}
          py={12}
          radius={20}
          style={{
            pointerEvents: 'auto',
            backgroundColor: 'rgba(255, 255, 255, 0.96)',
            backdropFilter: 'blur(10px)',
            border: '1.5px solid #1d1d1d',
            boxShadow: isCompact
              ? '0 8px 24px rgba(29, 29, 29, 0.08)'
              : '0 3px 0 0 #1d1d1d',
            maxWidth: isCompact ? 760 : 1140,
            margin: '0 auto',
            transition:
              'max-width 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease',
          }}
        >
          <Group justify="space-between" wrap="nowrap">
            {/* Wordmark */}
            <Anchor
              href="#home"
              underline="never"
              onClick={e => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.25rem',
                letterSpacing: '-0.03em',
                color: '#1d1d1d',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  backgroundColor: '#e3e3ff',
                  border: '1.5px solid #1d1d1d',
                  display: 'inline-block',
                }}
              />
              {PROFILE.name}
            </Anchor>

            {/* Full Nav Links (visible on desktop when at top of page) */}
            {!isCompact && (
              <Group gap="lg" visibleFrom="md">
                {NAV_ITEMS.map(item => (
                  <UnstyledButton
                    key={item.href}
                    className="roll-trigger"
                    onClick={() => handleNavClick(item.href)}
                    style={{
                      fontWeight: 500,
                      fontSize: '0.95rem',
                      color: '#1d1d1d',
                      padding: '4px 2px',
                    }}
                  >
                    <RollText>{item.label}</RollText>
                  </UnstyledButton>
                ))}
                <UnstyledButton
                  className="roll-trigger"
                  onClick={() => {
                    close();
                    onOpenContact();
                  }}
                  style={{
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    color: '#1d1d1d',
                    padding: '4px 2px',
                  }}
                >
                  <RollText>Contact</RollText>
                </UnstyledButton>
              </Group>
            )}

            {/* Right Controls */}
            <Group gap={8} wrap="nowrap">
              {!isCompact && (
                <Group gap={8} visibleFrom="sm">
                  {PROFILE.socials.map(social => (
                    <ActionIcon
                      key={social.label}
                      component="a"
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      variant="default"
                      size={36}
                      radius={10}
                      style={{
                        border: '1.5px solid #1d1d1d',
                        color: '#1d1d1d',
                        backgroundColor: '#ffffff',
                      }}
                    >
                      {renderSocialIcon(social.icon)}
                    </ActionIcon>
                  ))}
                </Group>
              )}

              {/* Compact / Mobile Burger Toggle */}
              <Box hiddenFrom={isCompact ? undefined : 'md'}>
                <Burger
                  opened={menuOpened}
                  onClick={toggle}
                  size="xs"
                  color="#1d1d1d"
                  aria-label="Toggle navigation menu"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    border: '1.5px solid #1d1d1d',
                    backgroundColor: menuOpened ? '#e3e3ff' : '#ffffff',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                />
              </Box>
            </Group>
          </Group>

          {/* Expandable Dropdown Menu */}
          <Collapse in={menuOpened}>
            <Divider my="sm" color="#1d1d1d" opacity={0.18} />
            <Stack gap="xs" py={4}>
              {NAV_ITEMS.map(item => (
                <UnstyledButton
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: '#1d1d1d',
                  }}
                >
                  {item.label}
                </UnstyledButton>
              ))}
              <UnstyledButton
                onClick={() => {
                  close();
                  onOpenContact();
                }}
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  fontWeight: 600,
                  fontSize: '1rem',
                  color: '#1d1d1d',
                  backgroundColor: '#e3e3ff',
                  border: '1.5px solid #1d1d1d',
                }}
              >
                Contact Me
              </UnstyledButton>

              <Group gap="xs" mt="xs" px={6}>
                <Text size="xs" c="dimmed" fw={600} tt="uppercase">
                  Connect:
                </Text>
                {PROFILE.socials.map(social => (
                  <ActionIcon
                    key={social.label}
                    component="a"
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    variant="default"
                    size={34}
                    radius={10}
                    style={{
                      border: '1.5px solid #1d1d1d',
                      color: '#1d1d1d',
                      backgroundColor: '#ffffff',
                    }}
                  >
                    {renderSocialIcon(social.icon)}
                  </ActionIcon>
                ))}
              </Group>
            </Stack>
          </Collapse>
        </Paper>
      </Container>
    </Box>
  );
}
