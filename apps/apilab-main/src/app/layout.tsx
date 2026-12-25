import './global.css';
import { iconsFont, manrope } from './fonts';
import * as Tooltip from '@radix-ui/react-tooltip';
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
    <html lang="ru" className={`${manrope.variable} ${iconsFont.variable}`}>
      <body>
        <Tooltip.Provider delayDuration={200}>
          <ExpandedStateProvider>{children}</ExpandedStateProvider>
        </Tooltip.Provider>
      </body>
    </html>
  );
}
