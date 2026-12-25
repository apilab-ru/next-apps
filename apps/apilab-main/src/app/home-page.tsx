import styles from './page.module.scss';
import type { Language } from '@/i18n/i18n';
import DocumentLanguage from '@/i18n/document-language';
import Intro from '@/sections/intro/intro';
import Menu from '@/sections/menu/menu';
import About from '@/sections/about/about';
import Skills from '@/sections/skills/skills';
import Experience from '@/sections/experience/experience';
import Portfolio from '@/sections/portfolio/portfolio';
import Footer from '@/sections/footer/footer';
import ScrollHashSync from '@/sections/scroll-hash-sync/scroll-hash-sync';

export function HomePage({ language }: { language: Language }) {
  return (
    <div className={styles.page}>
      <DocumentLanguage language={language} />
      <Menu language={language} />
      <ScrollHashSync />
      <main>
        <Intro language={language} />
        <Portfolio language={language} />
        <Experience language={language} />
        <Skills language={language} />
        <About language={language} />
      </main>
      <Footer language={language} />
    </div>
  );
}

export default HomePage;
