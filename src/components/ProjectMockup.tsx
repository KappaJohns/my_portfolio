import { Badge, Box, Group, Paper, SimpleGrid, Stack, Text } from '@mantine/core';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectMockupProps {
  type: ProjectItem['mockupType'];
}

export function ProjectMockup({ type }: ProjectMockupProps) {
  if (type === 'bittorrent') {
    return (
      <Paper
        p={{ base: 'md', sm: 'xl' }}
        radius={16}
        style={{
          border: '1.5px solid #1d1d1d',
          backgroundColor: '#1d1d1d',
          color: '#ffffff',
          boxShadow: '0 6px 0 0 rgba(29, 29, 29, 0.14)',
        }}
      >
        <Group justify="space-between" mb="md">
          <Group gap={6}>
            <Box w={10} h={10} style={{ borderRadius: '50%', background: '#fabfc9' }} />
            <Box w={10} h={10} style={{ borderRadius: '50%', background: '#ffe7a9' }} />
            <Box w={10} h={10} style={{ borderRadius: '50%', background: '#dbf5f0' }} />
          </Group>
          <Text size="xs" ff="monospace" c="gray.4">
            bittorrent-client • C99 / TCP
          </Text>
        </Group>

        <Stack gap="xs" ff="monospace" fz={{ base: 'xs', sm: 'sm' }}>
          <Text c="#e9fac0">$ ./bt_client --torrent sample.torrent --port 6881</Text>
          <Text c="gray.3">[bencode] parsed metafile • announce: tracker.local:6969</Text>
          <Text c="#e3f2ff">[sha1] info_hash: 8a4f9c2e1b7d...03f1 • pieces: 128</Text>
          <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="xs" mt="xs">
            {[
              { peer: '10.0.0.14:6881', state: 'UNCHOKED', rate: '4.2 MB/s' },
              { peer: '10.0.0.29:6882', state: 'PIECE #42', rate: '3.8 MB/s' },
              { peer: '10.0.0.51:6881', state: 'VERIFIED', rate: 'SHA-1 OK' },
            ].map(item => (
              <Box
                key={item.peer}
                p="xs"
                style={{
                  borderRadius: 10,
                  border: '1px solid rgba(255,255,255,0.2)',
                  backgroundColor: 'rgba(255,255,255,0.05)',
                }}
              >
                <Text size="xs" c="gray.4" ff="monospace">
                  {item.peer}
                </Text>
                <Text size="xs" fw={700} c="#ffe7a9" ff="monospace">
                  {item.state}
                </Text>
                <Text size="xs" c="#dbf5f0" ff="monospace">
                  {item.rate}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Paper>
    );
  }

  if (type === 'panorama') {
    return (
      <Paper
        p={{ base: 'md', sm: 'xl' }}
        radius={16}
        style={{
          border: '1.5px solid #1d1d1d',
          backgroundColor: '#ffffff',
          boxShadow: '0 6px 0 0 rgba(29, 29, 29, 0.1)',
        }}
      >
        <Group justify="space-between" mb="md">
          <Text fw={700} size="sm" c="#1d1d1d">
            SIFT + ANMS + RANSAC Pipeline
          </Text>
          <Badge
            variant="light"
            radius="xl"
            style={{
              backgroundColor: '#e3f2ff',
              color: '#1d1d1d',
              border: '1px solid #1d1d1d',
            }}
          >
            OpenCV / NumPy
          </Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm" mb="md">
          {['Frame 01 (Left)', 'Frame 02 (Center)', 'Frame 03 (Right)'].map(
            (frame, idx) => (
              <Box
                key={frame}
                p="sm"
                style={{
                  borderRadius: 12,
                  border: '1.5px solid #1d1d1d',
                  background:
                    idx === 0
                      ? 'linear-gradient(135deg, #e3f2ff 0%, #f0f0ff 100%)'
                      : idx === 1
                        ? 'linear-gradient(135deg, #f0f0ff 0%, #dbf5f0 100%)'
                        : 'linear-gradient(135deg, #dbf5f0 0%, #ffe7a9 100%)',
                  minHeight: 74,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Group gap={6}>
                  <Box w={7} h={7} style={{ borderRadius: '50%', background: '#1d1d1d' }} />
                  <Box w={7} h={7} style={{ borderRadius: '50%', background: '#fabfc9', border: '1px solid #1d1d1d' }} />
                  <Box w={7} h={7} style={{ borderRadius: '50%', background: '#ffe7a9', border: '1px solid #1d1d1d' }} />
                </Group>
                <Text size="xs" fw={600} c="#1d1d1d">
                  {frame}
                </Text>
              </Box>
            )
          )}
        </SimpleGrid>

        <Box
          p="sm"
          style={{
            borderRadius: 12,
            border: '1.5px solid #1d1d1d',
            background:
              'linear-gradient(90deg, #e3f2ff 0%, #f0f0ff 38%, #dbf5f0 70%, #ffe7a9 100%)',
          }}
        >
          <Group justify="space-between">
            <Text size="xs" fw={700} c="#1d1d1d">
              Stitched Panorama Output (Homography Aligned)
            </Text>
            <Text size="xs" ff="monospace" fw={600} c="#1d1d1d">
              inliers: 94.6%
            </Text>
          </Group>
        </Box>
      </Paper>
    );
  }

  if (type === 'smallc') {
    return (
      <Paper
        p={{ base: 'md', sm: 'xl' }}
        radius={16}
        style={{
          border: '1.5px solid #1d1d1d',
          backgroundColor: '#ffffff',
          boxShadow: '0 6px 0 0 rgba(29, 29, 29, 0.1)',
        }}
      >
        <Group justify="space-between" mb="md">
          <Text fw={700} size="sm" c="#1d1d1d">
            SmallC Compiler Frontend
          </Text>
          <Badge
            radius="xl"
            style={{
              backgroundColor: '#e3e3ff',
              color: '#1d1d1d',
              border: '1px solid #1d1d1d',
            }}
          >
            OCaml Evaluator
          </Badge>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
          {[
            {
              step: '01 • Lexer',
              bg: '#ffe3fb',
              code: 'int x = 3 + 4;\nprintf(x);',
            },
            {
              step: '02 • AST Parser',
              bg: '#e3f2ff',
              code: 'Seq(Declare(Int,"x"),\n  Assign("x", Add(3,4)))',
            },
            {
              step: '03 • Eval Env',
              bg: '#e9fac0',
              code: 'env["x"] => Int_Val 7\nstdout   => "7\\n"',
            },
          ].map(stage => (
            <Box
              key={stage.step}
              p="sm"
              style={{
                borderRadius: 12,
                border: '1.5px solid #1d1d1d',
                backgroundColor: stage.bg,
              }}
            >
              <Text size="xs" fw={700} mb={6} c="#1d1d1d">
                {stage.step}
              </Text>
              <Text
                size="xs"
                ff="monospace"
                c="#1d1d1d"
                style={{ whiteSpace: 'pre-wrap', lineHeight: 1.45 }}
              >
                {stage.code}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
      </Paper>
    );
  }

  return (
    <Paper
      p={{ base: 'md', sm: 'xl' }}
      radius={16}
      style={{
        border: '1.5px solid #1d1d1d',
        backgroundColor: '#ffffff',
        boxShadow: '0 6px 0 0 rgba(29, 29, 29, 0.1)',
      }}
    >
      <Group justify="space-between" mb="md">
        <Group gap={6}>
          <Box w={10} h={10} style={{ borderRadius: '50%', background: '#fabfc9', border: '1px solid #1d1d1d' }} />
          <Box w={10} h={10} style={{ borderRadius: '50%', background: '#ffe7a9', border: '1px solid #1d1d1d' }} />
          <Box w={10} h={10} style={{ borderRadius: '50%', background: '#dbf5f0', border: '1px solid #1d1d1d' }} />
        </Group>
        <Text size="xs" ff="monospace" fw={600} c="#454545">
          johnny-chiu.dev • React + TS + Mantine
        </Text>
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
        <Box
          p="sm"
          style={{
            borderRadius: 12,
            border: '1.5px solid #1d1d1d',
            backgroundColor: '#e3e3ff',
          }}
        >
          <Text size="xs" fw={700} c="#1d1d1d">
            Mantine v8
          </Text>
          <Text size="xs" c="#454545" mt={4}>
            Accessible theme, forms, modals & responsive grid.
          </Text>
        </Box>
        <Box
          p="sm"
          style={{
            borderRadius: 12,
            border: '1.5px solid #1d1d1d',
            backgroundColor: '#ffe7a9',
          }}
        >
          <Text size="xs" fw={700} c="#1d1d1d">
            TypeScript
          </Text>
          <Text size="xs" c="#454545" mt={4}>
            Strict component contracts & typed portfolio data.
          </Text>
        </Box>
        <Box
          p="sm"
          style={{
            borderRadius: 12,
            border: '1.5px solid #1d1d1d',
            backgroundColor: '#dbf5f0',
          }}
        >
          <Text size="xs" fw={700} c="#1d1d1d">
            Framer Motion
          </Text>
          <Text size="xs" c="#454545" mt={4}>
            Scroll reveals, tactile card decks & spring motion.
          </Text>
        </Box>
      </SimpleGrid>
    </Paper>
  );
}
