import { useState } from 'react';
import { GraduationCap, FlaskConical, Lightbulb, Coffee } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolio';
import { useScrollAnimation } from '../hooks/useAnimations';

function AboutPortrait() {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(aboutData.photo) && !failed;
  const initials = `${personalInfo.firstName[0] ?? ''}${personalInfo.lastName[0] ?? ''}`;

  return (
    <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full overflow-hidden border-2 border-theme bg-surface">
      {showPhoto ? (
        <img
          src={aboutData.photo}
          alt={`${personalInfo.name} portrait`}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center font-mono text-5xl font-bold text-accent"
          style={{
            background:
              'linear-gradient(135deg, var(--color-primary-light), var(--color-primary-lighter))',
          }}
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className=" relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="section-heading" ref={ref}>
          <h2>
            <span className="section-number">01.</span>
            About Me
          </h2>
        </div>

        <div className={`flex justify-center mb-12 fade-in ${isVisible ? 'visible' : ''}`}>
          <AboutPortrait />
        </div>

        <div className={`grid lg:grid-cols-5 gap-12 fade-in ${isVisible ? 'visible' : ''}`}>
          {/* Bio */}
          <div className="lg:col-span-3 space-y-6">
            <p className="text-secondary leading-relaxed text-lg">
              {aboutData.bio}
            </p>
            <p className="text-secondary leading-relaxed text-lg">
              {aboutData.bio2}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-theme">
                <GraduationCap size={24} className="text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-highlight text-sm">{aboutData.education.degree}</p>
                  <p className="text-secondary text-sm">{aboutData.education.school} - {aboutData.education.year}</p>
                  <p className="text-accent text-xs font-mono mt-1">GPA: {aboutData.education.gpa}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-theme">
                <FlaskConical size={24} className="text-accent mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-highlight text-sm">Published Researcher</p>
                  <p className="text-secondary text-sm">ICATC 2026 — MERLIN-YOLO</p>
                  <p className="text-accent text-xs font-mono mt-1">Small-object detection in UAV imagery</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interests & Quick Facts */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Lightbulb size={20} className="text-accent" />
                <h3 className="font-semibold text-highlight">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {aboutData.interests.map(interest => (
                  <span key={interest} className="skill-badge text-xs">
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Coffee size={20} className="text-accent" />
                <h3 className="font-semibold text-highlight">Quick Facts</h3>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary">Location</span>
                  <span className="text-highlight font-mono">{personalInfo.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Experience</span>
                  <span className="text-highlight font-mono">Internship + Part-time</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Availability</span>
                  <span className="text-accent font-mono text-right">{personalInfo.availability}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Focus</span>
                  <span className="text-highlight font-mono">Full Stack &amp; CV</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
