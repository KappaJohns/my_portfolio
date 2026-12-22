import { useState } from 'react';
import {
  Alert,
  Button,
  Group,
  Modal,
  Stack,
  Text,
  Textarea,
  TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconCheck, IconSend } from '@tabler/icons-react';
import { RollText } from './RollText';

interface ContactModalProps {
  opened: boolean;
  onClose: () => void;
}

interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export function ContactModal({ opened, onClose }: ContactModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      email: '',
      message: '',
    },
    validate: {
      name: value =>
        value.trim().length < 2 ? 'Please enter your name' : null,
      email: value =>
        /^\S+@\S+\.\S+$/.test(value.trim())
          ? null
          : 'Please enter a valid email address',
      message: value =>
        value.trim().length < 8
          ? 'Please include a short message (at least 8 characters)'
          : null,
    },
  });

  const handleClose = () => {
    setSubmitted(false);
    form.reset();
    onClose();
  };

  const handleSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    try {
      const body = new URLSearchParams({
        'form-name': 'contact-form',
        name: values.name,
        email: values.email,
        message: values.message,
      }).toString();

      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
    } catch {
      // Local dev server does not process Netlify POSTs; show confirmation gracefully
    } finally {
      setSubmitting(false);
      setSubmitted(true);
      form.reset();
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={handleClose}
      centered
      size="md"
      radius={22}
      overlayProps={{ backgroundOpacity: 0.55, blur: 4 }}
      title={
        <Text
          fw={800}
          fz="1.4rem"
          c="#1d1d1d"
          style={{
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.025em',
          }}
        >
          Contact Me
        </Text>
      }
      styles={{
        content: {
          backgroundColor: '#ffffff',
          border: '1.5px solid #1d1d1d',
          boxShadow: '0 6px 0 0 #1d1d1d',
        },
        header: {
          backgroundColor: '#e3e3ff',
          borderBottom: '1.5px solid #1d1d1d',
          padding: '18px 24px',
        },
        body: {
          backgroundColor: '#ffffff',
          padding: '24px',
        },
      }}
    >
      {submitted ? (
        <Stack gap="md" py="sm">
          <Alert
            radius={14}
            icon={<IconCheck size={18} />}
            title="Message received!"
            styles={{
              root: {
                backgroundColor: '#dbf5f0',
                border: '1.5px solid #1d1d1d',
                color: '#1d1d1d',
              },
              title: { color: '#1d1d1d' },
              message: { color: '#1d1d1d' },
              icon: { color: '#1d1d1d' },
            }}
          >
            Thanks for reaching out — I&apos;ll get back to you as soon as I
            can.
          </Alert>
          <Group justify="flex-end">
            <Button
              className="meeko-btn"
              radius={12}
              onClick={handleClose}
            >
              Done
            </Button>
          </Group>
        </Stack>
      ) : (
        <form
          name="contact-form"
          method="POST"
          data-netlify="true"
          onSubmit={form.onSubmit(handleSubmit)}
        >
          <input type="hidden" name="form-name" value="contact-form" />
          <Stack gap="md">
            <Text size="sm" c="var(--ink-muted)">
              Send a quick note about opportunities, projects, or anything
              you&apos;d like to chat about.
            </Text>

            <TextInput
              label="Name"
              name="name"
              placeholder="John Smith"
              required
              radius={12}
              key={form.key('name')}
              {...form.getInputProps('name')}
              styles={{
                input: { border: '1.5px solid #1d1d1d' },
                label: { fontWeight: 600, marginBottom: 4, color: '#1d1d1d' },
              }}
            />

            <TextInput
              label="Email"
              name="email"
              type="email"
              placeholder="example@gmail.com"
              required
              radius={12}
              key={form.key('email')}
              {...form.getInputProps('email')}
              styles={{
                input: { border: '1.5px solid #1d1d1d' },
                label: { fontWeight: 600, marginBottom: 4, color: '#1d1d1d' },
              }}
            />

            <Textarea
              label="Message"
              name="message"
              placeholder="What's on your mind?"
              minRows={4}
              autosize
              required
              radius={12}
              key={form.key('message')}
              {...form.getInputProps('message')}
              styles={{
                input: { border: '1.5px solid #1d1d1d' },
                label: { fontWeight: 600, marginBottom: 4, color: '#1d1d1d' },
              }}
            />

            <Group justify="flex-end" mt="xs">
              <Button
                type="submit"
                size="md"
                radius={12}
                loading={submitting}
                className="meeko-btn roll-trigger"
                rightSection={<IconSend size={16} stroke={2} />}
              >
                <RollText>Send Message</RollText>
              </Button>
            </Group>
          </Stack>
        </form>
      )}
    </Modal>
  );
}
