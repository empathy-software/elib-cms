import type { Route } from './+types/home';
import type {MenuData, Section} from '~/types/cms';
import logo from '../assets/ai-em.svg';
import MainNav from '~/components/main-nav';
import MobileNavToggle from '~/components/mobile-nav-toggle';
import { useHomeData } from '~/hooks/useHomeData';
import { Link, useRouteLoaderData } from 'react-router';
import { DateTime } from 'luxon';
import AiEmBannerEmbed from '~/components/aiem-banner-embed';
import { Resume}  from '~/components/resume';

const DESC_TRUNCATE_LENGTH = 200;
const DISPLAY_BANNER = true;

const truncate = (input: string) =>
    input.length > DESC_TRUNCATE_LENGTH
        ? `${input.substring(0, DESC_TRUNCATE_LENGTH - 1)}…`
        : input;


export function meta({ matches, location }: Route.MetaArgs) {
  const siteShellMatch = matches.find(
      (match) => match?.id === 'routes/site-shell'
  );
  const homeData = siteShellMatch?.data as
      { homeData: { sectionData: Section, menuData: MenuData, env: any }} | undefined;
  const content = homeData?.homeData?.sectionData?.content;

  const description = `
    Ai-em is senior web development consultancy, since 2008.
  `;

  let title = 'Ai-em';

  const page = content?.heading?.heading ?? '';

  const socialDescription = content?.body?.body ? [content?.body?.body.replace(
      /<[^>]+>/g,
      ''
  )] : [];

  const stamp = content?.stamp ? DateTime.fromSQL(content?.stamp).toISO(): '';

  const url = 'https://www.ai-em.net';

  if (page) {
    title = `${title} | ${page}`;
  }

  let social: any[] = [];

  social = [
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:site',
      content: '@ai_em',
    },
    {
      name: 'twitter:creator',
      content: '@ai_em',
    },
    {
      name: 'og:type',
      content: 'article',
    },
    {
      name: 'og:url',
      content: `${url}${location.pathname}`,
    },

    {
      name: 'og:site_name',
      content: 'intimacywithmedium',
    },
    {
      name: 'twitter:title',
      content: title,
    },
    {
      name: 'og:title',
      content: title,
    },
  ];

  if (page) {
    social = [
      ...social,
      {
        name: 'article:section',
        content: page,
      },
    ];
  }

  if (stamp) {
    social = [
      ...social,
      {
        name: 'article:published_time',
        content: stamp,
      },
      {
        name: 'article:modified_time',
        content: stamp,
      },
    ];
  }

  if (socialDescription.length > 0) {
    social = [
      ...social,
      {
        name: 'twitter:description',
        content: truncate(socialDescription.join(' ')),
      },
      {
        name: 'og:description',
        content: socialDescription.join(' '),
      },
    ];
  }


  return [
    { title },
    {
      name: 'description',
      content: [description, ...socialDescription].join(' '),
    },
    { name: 'theme-color', content: '#050C1CFF' },
    ...social,
  ];
}

export default function Home() {
  const homeData = useHomeData();
  const content = homeData?.sectionData?.content;
  const menuData = homeData?.menuData;

  const data = useRouteLoaderData('root');
  const bannerUrl = 'https://cms.ai-em.net/banner/index.php';

  return (
      <div className="min-h-screen flex flex-col">
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
            <Link to="/" className="shrink-0">
              <img
                  src={logo}
                  alt="Ai-em"
                  className="w-36 md:w-44 lg:w-48 h-auto"
              />
            </Link>

            <div className="hidden lg:block">
              <MainNav items={menuData?.content.sections ?? []} />
            </div>

            <MobileNavToggle items={menuData?.content.sections ?? []} />
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto w-full max-w-7xl px-6 py-10 md:py-14">
            {DISPLAY_BANNER && <div className="mb-8"><AiEmBannerEmbed url={bannerUrl} /></div>}
            <div
                className="cms-page"
                dangerouslySetInnerHTML={{ __html: content?.body?.body ?? '' }}
            />
            {content?.template === 'B' && <Resume config={data.configData} data={content}/>}
          </div>
        </main>

        <footer className="border-t border-white/10 bg-black/20">
          <div className="mx-auto flex min-h-24 w-full max-w-7xl items-center justify-center px-6">
          <span className="text-center text-sm text-white/70">
            &copy; 2026 Ai-Em Ltd
          </span>
          </div>
        </footer>
      </div>
  );
}
