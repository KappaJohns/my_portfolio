import { IconMail } from '@tabler/icons-react';
import { UnstyledButton } from '@mantine/core';

interface RotatingStampProps {
  text?: string;
  size?: number;
  bgColor?: string;
  onClick?: () => void;
}

export function RotatingStamp({
  text = 'OPEN TO ROLES • SOFTWARE ENGINEER • ',
  size = 124,
  bgColor = '#ffe7a9',
  onClick,
}: RotatingStampProps) {
  const pathId = `stamp-circle-${text.length}-${size}`;

  return (
    <UnstyledButton
      onClick={onClick}
      aria-label="Open contact form"
      className="stamp-badge"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: bgColor,
        border: '1.5px solid #1d1d1d',
        boxShadow: '0 4px 0 0 #1d1d1d',
        display: 'grid',
        placeItems: 'center',
        position: 'relative',
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
      }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size - 8}
        height={size - 8}
        className="stamp-spin"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill="#1d1d1d"
          fontSize="8.8"
          fontWeight="700"
          letterSpacing="1.35"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <span
        style={{
          position: 'absolute',
          width: 40,
          height: 40,
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          border: '1.5px solid #1d1d1d',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <IconMail size={19} stroke={1.8} color="#1d1d1d" />
      </span>
    </UnstyledButton>
  );
}
