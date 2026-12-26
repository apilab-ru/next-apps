import './global.css';
import { manrope } from './fonts';
import { ExpandedStateProvider } from '@/hooks/use-expanded-state';

export const metadata = {
  title: 'Виктор Захаров — Full-Stack Engineer',
  description:
    'Создаю продукты от базы данных и API до интерфейса и деплоя: TypeScript, React, Angular, NestJS.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={manrope.variable}>
      <body>
        <ExpandedStateProvider>{children}</ExpandedStateProvider>
      </body>
    </html>
  );
}
