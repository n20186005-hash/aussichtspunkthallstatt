import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig } from '@/config';
import { guidePages, type Locale } from '@/lib/guidePages';
import { nearbyAttractions } from '@/lib/nearbyAttractions';
import { lakeMap as copy } from '@/lib/lakeMap';

export const dynamic = 'force-dynamic';

type Params = { params: Promise<{ locale: string }> };

function language(value: string): Locale {
  if (value === 'en' || value === 'zh' || value === 'de') return value;
  return notFound();
}

const url = (locale: Locale) => `${siteConfig.baseUrl}/${locale}/guide/salzkammergut-route-map`;
const trip = 'https://www.viator.com/tours/Salzburg/Hallstatt-Tour-from-Salzburg/d451-3595HALLSTADT?pid=P00339361&mcid=42383&medium=link&campaign=aussichtspunkthallstatt-com';
const places = [...guidePages, ...nearbyAttractions];

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const l = language((await params).locale);
  const title = copy.title[l];
  const description = copy.description[l];
  const canonical = url(l);
  return {
    title, description,
    alternates: { canonical, languages: { en: url('en'), de: url('de'), zh: url('zh'), 'x-default': url('en') } },
    openGraph: { title, description, url: canonical, type: 'article' },
    twitter: { card: 'summary', title, description },
  };
}

const paths = [
  [[165,278],[150,250],[155,221]],
  [[48,316],[66,352],[92,388]],
  [[321,213],[396,183],[448,161]],
  [[152,94],[119,91],[143,46]],
  [[264,275],[327,244],[378,218]],
];

function Region({ l }: { l: Locale }) {
  return (
    <figure>
      <svg viewBox="0 0 480 420" className="w-full rounded-2xl" role="img" aria-labelledby="region-title">
        <title id="region-title">{copy.caption[l]} {copy.routes.map(r => r.name[l]).join(' · ')}</title>
        <defs>
          <pattern id="paper" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#c5bfaa" />
          </pattern>
          <g id="ridge" stroke="#829b83" strokeWidth="2" fill="#dce7d8" strokeLinejoin="round">
            <path d="M0 42L27 8L41 24L55 0L86 42Z" />
            <path fill="white" d="M16 22L27 8L37 20L29 17L24 23ZM43 20L55 0L68 18L58 14L54 20L50 15Z"/>
          </g>
        </defs>
        <rect width="480" height="420" fill="#fcf6e9"/>
        <rect width="480" height="420" fill="url(#paper)"/>
        <use href="#ridge" x="15" y="155"/><use href="#ridge" x="268" y="66"/>
        <use href="#ridge" x="182" y="352"/><use href="#ridge" x="366" y="324"/>
        <g fill="#9bd6de" stroke="#579aa7" strokeWidth="2">
          <path d="M181 164Q214 145 206 184T214 244Q209 282 180 292Q194 245 176 213Z"/>
          <path d="M304 221Q329 198 382 182Q370 211 304 221Z"/>
          <path d="M391 186L432 161Q426 181 391 186Z"/>
          <path d="M38 304L54 339L44 334ZM78 375L106 397L91 395Z"/>
        </g>
        <g fontSize="21" fontWeight="600" fill="#234239">
          <text x="168" y="65">Bad Ischl</text><text x="25" y="249">Hallstatt</text>
          <text x="49" y="287">Gosau</text><text x="267" y="309">Bad Aussee</text>
          <text x="293" y="149">Grundlsee</text><text x="382" y="255">Gößl</text>
          <text x="430" y="39">N</text><path d="M438 47L427 80L438 73L449 80Z"/>
        </g>
        {paths.map((points, i) => (
          <g key={i} fill={copy.routes[i].color}>
            <polyline points={points.map(p => p.join(',')).join(' ')} stroke={copy.routes[i].color} strokeWidth="5" strokeDasharray="6 4" fill="none"/>
            {points.map(([x,y], j) => (
              <circle key={j} cx={x} cy={y} r={j ? 6 : 15} stroke="white" strokeWidth="2"/>
            ))}
            <text x={points[0][0]} y={points[0][1]+6} fill="white" fontSize="18" fontWeight="700" textAnchor="middle">{i+1}</text>
          </g>
        ))}
      </svg>
      <figcaption className="text-sm mt-3">{copy.caption[l]}</figcaption>
    </figure>
  );
}

export default async function LakeRoutes({ params }: Params) {
  const l = language((await params).locale);
  setRequestLocale(l);
  return (
    <>
      <Header solid />
      <main className="mx-auto max-w-5xl px-5 pt-24 pb-14 leading-7 [overflow-wrap:anywhere]" style={{ color: 'var(--text-primary)' }}>
        <Link className="underline" href={`/${l}/guide`}>← {copy.back[l]}</Link>
        <h1 className="text-4xl font-bold my-5">{copy.title[l]}</h1>
        <p>{copy.intro[l]}</p>
        <div className="grid md:grid-cols-2 items-center gap-6 my-8">
          <Region l={l} />
          <nav aria-label={copy.title[l]}>
            {copy.routes.map((r,i) => (
              <a key={i} href={`#tour-${i+1}`} className="flex gap-3 py-3 items-center font-semibold underline">
                <span style={{backgroundColor:r.color}} className="shrink-0 w-8 h-8 rounded-full text-center leading-8 text-white">{i+1}</span>
                {r.name[l]}
              </a>
            ))}
          </nav>
        </div>
        {copy.routes.map((r,i) => (
          <section id={`tour-${i+1}`} key={i} className="mb-8 rounded-2xl p-5 md:p-8 scroll-mt-24" style={{background:'var(--bg-secondary)',borderTop:'5px solid '+r.color}}>
            <h2 className="text-2xl font-bold mb-3">{i+1} · {r.name[l]}</h2>
            <p>{r.summary[l]}</p>
            <ol className="list-decimal pl-5 my-5 space-y-4">
              {r.stops.map(s => {
                const place = places.find(p => p.slug === s.slug);
                if (!place) throw new Error('Unknown guide '+s.slug);
                return (
                  <li key={s.slug}>
                    <Link className="font-semibold underline" href={`/${l}/guide/${s.slug}`}>{place.title[l]}</Link>
                    <p>{s.note[l]}</p>
                  </li>
                );
              })}
            </ol>
            {i === 0 && (
              <aside className="my-6 border rounded-xl p-4" style={{borderColor:'var(--border-color)'}}>
                <h3 className="text-xl font-semibold">{copy.coach[l]}</h3>
                <p className="my-3">{copy.details[l]}</p>
                <a href={trip} rel="sponsored nofollow noopener" className="flex items-center justify-center w-full rounded-xl text-center px-4 py-3 font-bold focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-orange-500" style={{minHeight:64,backgroundColor:'#003853',color:'#fff'}}>{copy.cta[l]}</a>
                <p className="mt-3 text-sm leading-6">{copy.disclosure[l]} <Link href={`/${l}/privacy-policy`} className="underline">{copy.privacy[l]}</Link></p>
              </aside>
            )}
            <div className="flex gap-4 flex-wrap">
              {r.sources.map(s => <a className="underline" key={s.url} href={s.url}>{s.label[l]} ↗</a>)}
              <a className="underline" href="https://www.oebb.at/en/fahrplan/fahrplanauskunft">{copy.planner[l]} ↗</a>
            </div>
          </section>
        ))}
        <h2 className="text-2xl font-bold my-4">{copy.tips[l]}</h2>
        <p>{copy.advice[l]}</p>
        <h2 className="text-2xl font-bold mt-8 mb-4">{copy.faqTitle[l]}</h2>
        {copy.faq.map(item => (
          <details className="py-4 border-b" style={{borderColor:'var(--border-color)'}} key={item.q[l]}>
            <summary className="font-semibold cursor-pointer">{item.q[l]}</summary>
            <p className="mt-2">{item.a[l]}</p>
          </details>
        ))}
      </main>
      <Footer />
    </>
  );
}
