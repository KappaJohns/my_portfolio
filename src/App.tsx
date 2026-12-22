import { MantineProvider } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactModal } from './components/ContactModal';
import { ExperienceSection } from './components/ExperienceSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { portfolioTheme } from './theme';

export function App() {
  const [contactOpened, { open: openContact, close: closeContact }] =
    useDisclosure(false);

  return (
    <MantineProvider theme={portfolioTheme} forceColorScheme="light">
      <Navbar onOpenContact={openContact} />

      <main>
        <HeroSection onOpenContact={openContact} />
        <ProjectsSection />
        <ExperienceSection />
        <AboutSection onOpenContact={openContact} />
        <CapabilitiesSection />
      </main>

      <FooterSection onOpenContact={openContact} />

      <ContactModal opened={contactOpened} onClose={closeContact} />
    </MantineProvider>
  );
}

export default App;
