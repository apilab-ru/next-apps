import type { Metadata } from 'next';
import HomePage from '../home-page';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Viktor Zakharov — Lead Frontend Developer',
  description: 'Frontend developer portfolio',
};

export default function EnglishPage() {
  return <HomePage language="en" />;
}
