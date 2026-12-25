import type { Metadata } from 'next';
import HomePage from '../home-page';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Viktor Zakharov — Full-Stack Engineer',
  description:
    'I build products end to end with TypeScript, React, Angular and NestJS, from database and API to interface and deployment.',
};

export default function EnglishPage() {
  return <HomePage language="en" />;
}
