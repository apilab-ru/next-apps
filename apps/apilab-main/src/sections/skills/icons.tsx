import type { ComponentType, SVGProps } from 'react';
// Brand logos: Simple Icons (CC0) and Devicon (MIT, Playwright).
import AngularLogo from '../../../public/img/skills/angular.svg';
import CssLogo from '../../../public/img/skills/css.svg';
import CypressLogo from '../../../public/img/skills/cypress.svg';
import DockerLogo from '../../../public/img/skills/docker.svg';
import FirebaseLogo from '../../../public/img/skills/firebase.svg';
import GitLogo from '../../../public/img/skills/git.svg';
import GitlabLogo from '../../../public/img/skills/gitlab.svg';
import Html5Logo from '../../../public/img/skills/html5.svg';
import JavascriptLogo from '../../../public/img/skills/javascript.svg';
import JestLogo from '../../../public/img/skills/jest.svg';
import MobxLogo from '../../../public/img/skills/mobx.svg';
import NestjsLogo from '../../../public/img/skills/nestjs.svg';
import NextdotjsLogo from '../../../public/img/skills/nextdotjs.svg';
import NgrxLogo from '../../../public/img/skills/ngrx.svg';
import NodedotjsLogo from '../../../public/img/skills/nodedotjs.svg';
import NxLogo from '../../../public/img/skills/nx.svg';
import PhpLogo from '../../../public/img/skills/php.svg';
import PlaywrightLogo from '../../../public/img/skills/playwright.svg';
import PostgresqlLogo from '../../../public/img/skills/postgresql.svg';
import ReactLogo from '../../../public/img/skills/react.svg';
import ReactivexLogo from '../../../public/img/skills/reactivex.svg';
import SentryLogo from '../../../public/img/skills/sentry.svg';
import StorybookLogo from '../../../public/img/skills/storybook.svg';
import SymfonyLogo from '../../../public/img/skills/symfony.svg';
import TanstackQueryLogo from '../../../public/img/skills/tanstackquery.svg';
import TypescriptLogo from '../../../public/img/skills/typescript.svg';
import ViteLogo from '../../../public/img/skills/vite.svg';
import WebpackLogo from '../../../public/img/skills/webpack.svg';
import WebrtcLogo from '../../../public/img/skills/webrtc.svg';
// Generic concept icons: Lucide (ISC).
import LongPollingIcon from '../../../public/img/skills/long-polling.svg';
import MicrofrontendsIcon from '../../../public/img/skills/microfrontends.svg';
import SsrSsgIcon from '../../../public/img/skills/ssr-ssg.svg';
import WebsocketIcon from '../../../public/img/skills/websocket.svg';

type IconProps = SVGProps<SVGSVGElement>;

const icons: Record<string, ComponentType<IconProps>> = {
  angular: AngularLogo,
  css: CssLogo,
  cypress: CypressLogo,
  docker: DockerLogo,
  firebase: FirebaseLogo,
  git: GitLogo,
  gitlab: GitlabLogo,
  html5: Html5Logo,
  javascript: JavascriptLogo,
  jest: JestLogo,
  'long-polling': LongPollingIcon,
  microfrontends: MicrofrontendsIcon,
  mobx: MobxLogo,
  nestjs: NestjsLogo,
  nextdotjs: NextdotjsLogo,
  ngrx: NgrxLogo,
  nodejs: NodedotjsLogo,
  nx: NxLogo,
  php: PhpLogo,
  playwright: PlaywrightLogo,
  postgresql: PostgresqlLogo,
  react: ReactLogo,
  reactivex: ReactivexLogo,
  sentry: SentryLogo,
  'ssr-ssg': SsrSsgIcon,
  storybook: StorybookLogo,
  symfony: SymfonyLogo,
  tanstackquery: TanstackQueryLogo,
  typescript: TypescriptLogo,
  vite: ViteLogo,
  webpack: WebpackLogo,
  webrtc: WebrtcLogo,
  websocket: WebsocketIcon,
};

export function SkillIcon({ name, ...props }: { name: string } & IconProps) {
  const Icon = icons[name];
  if (!Icon) return null;
  return <Icon aria-hidden="true" focusable="false" {...props} />;
}
