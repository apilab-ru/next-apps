import './global.css';
import { manrope } from './fonts';
import { ExpandedStateProvider } from '@/hooks/use-expanded-state';

export const metadata = {
  title: 'Виктор Захаров — Full-Stack Engineer',
  description:
    'Создаю продукты от базы данных и API до интерфейса и деплоя: TypeScript, React, Angular, NestJS.',
};

const GTM_ID = 'GTM-KNPZFZJM';

const GTAG_INIT = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru" className={manrope.variable}>
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
        <script dangerouslySetInnerHTML={{ __html: GTAG_INIT }} />
      </head>
      <body>
        <ExpandedStateProvider>{children}</ExpandedStateProvider>
      </body>
    </html>
  );
}
