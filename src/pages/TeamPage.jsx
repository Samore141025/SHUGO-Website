import React from 'react';
import { companyProfile, teamMembers } from '../content/team';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SocialLinks } from '../components/SocialLinks';
import { TeamMaskAvatar } from '../components/TeamMaskAvatar';

export default function TeamPage() {
  return (
    <div className="section">
      <PageMeta
        title="Founding Team"
        description="Meet the builders engineering SHUGO's autonomous Blue Team virtual SOC."
      />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// ENGINEERING TEAM</span>
            <h1 className="section-title">The team building SHUGO</h1>
            <p className="section-lead">{companyProfile.stageNote}</p>
          </div>
        </Reveal>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {teamMembers.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 60}>
              <article
                className="team-member-card"
                data-cursor="card"
                data-cursor-label="TEAM"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(140px, 175px) 1fr',
                  gap: '22px',
                  background: 'var(--surface)',
                  border: '1px solid var(--border-strong)',
                  borderRadius: 'var(--radius-md)',
                  padding: '22px',
                  alignItems: 'start',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    aspectRatio: '1 / 1',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--primary)',
                    boxShadow: 'var(--shadow-glow)',
                    overflow: 'hidden',
                  }}
                >
                  <TeamMaskAvatar variant={member.id} name={member.name} />
                </div>

                <div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', marginBottom: '6px' }}>
                    {member.focus}
                  </div>

                  <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '4px' }}>{member.name}</h2>
                  <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                    {member.role}
                  </div>
                  <p style={{ fontSize: 'var(--text-sm)', marginBottom: '14px' }}>{member.bio}</p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                    {member.skills.map((sk) => (
                      <span
                        key={sk}
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          padding: '3px 9px',
                          borderRadius: 'var(--radius-pill)',
                          border: '1px solid var(--border)',
                          background: 'var(--surface-code)',
                        }}
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  <SocialLinks socials={member.socials} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <style>{`
          @media (max-width: 640px) {
            .team-member-card {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
