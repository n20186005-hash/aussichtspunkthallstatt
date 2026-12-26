import WeatherPanel from './WeatherPanel';

export default function WeatherSection() {
  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <WeatherPanel />
      </div>
    </section>
  );
}
