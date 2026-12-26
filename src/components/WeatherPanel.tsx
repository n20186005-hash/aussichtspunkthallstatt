import { useLocale } from 'next-intl';
import { forecastCopy, forecastUrl } from '@/lib/weather';

export default function WeatherPanel() {
  const locale = useLocale();
  const copy = forecastCopy[locale as keyof typeof forecastCopy] ?? forecastCopy.de;

  return (
    <div className="mx-auto max-w-5xl">
      <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-4">{copy.link}</h2>
      <p className="mb-4">{copy.intro}</p>
      <a href={forecastUrl} rel="noreferrer" className="underline underline-offset-4">GeoSphere Austria</a>
    </div>
  );
}
