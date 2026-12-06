import { Users, Calendar, Building2 } from 'lucide-react';
import { leadership } from '../data/portfolio';
import { useScrollAnimation } from '../hooks/useAnimations';
import { LeadershipConsts } from '../constants/constants';

export default function Leadership() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="leadership" className="py-24 relative" style={{ backgroundColor: 'var(--color-primary-light)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="section-heading" ref={ref}>
          <h2>
            <span className="section-number">06.</span>
            {LeadershipConsts.leadershipAndActivities}
          </h2>
        </div>

        <div className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-4 fade-in ${isVisible ? 'visible' : ''}`}>
          {leadership.map((item, index) => (
            <div key={index} className="glass-card p-6 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <Users size={18} className="text-accent" />
                </div>
                <h3 className="font-semibold text-highlight text-sm leading-snug">{item.role}</h3>
              </div>

              <div className="space-y-1.5 text-xs">
                <p className="flex items-start gap-1.5 text-secondary">
                  <Building2 size={13} className="text-accent mt-0.5 shrink-0" />
                  <span>{item.organization}</span>
                </p>
                <p className="flex items-center gap-1.5 text-secondary">
                  <Calendar size={13} className="text-accent shrink-0" />
                  <span className="font-mono">{item.period}</span>
                </p>
              </div>

              <p className="text-secondary text-xs leading-relaxed mt-1">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
