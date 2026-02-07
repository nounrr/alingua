import React from 'react';
import { useI18n } from '../i18n/I18nProvider';

interface CardProps {
  title: string;
  subtitle?: string;
  bullets?: string[];
  ctaHref?: string;
  logo?: React.ReactNode;
  accent?: 'pistachio' | 'teal' | 'purple' | 'amber' | string;
}

const ACCENT_STYLES: Record<string, { bg: string; border: string; btnBg: string; btnHover: string }> = {
  pistachio: { 
    bg: 'linear-gradient(135deg, #73927E 0%, #5e7e68 50%, #4A704F 100%)', 
    border: '#4A704F', 
    btnBg: 'linear-gradient(135deg, #5e7e68 0%, #4A704F 100%)', 
    btnHover: 'linear-gradient(135deg, #4A704F 0%, #3d5a42 100%)' 
  },
  teal: { 
    bg: 'linear-gradient(135deg, #73927E 0%, #5e7e68 50%, #4A704F 100%)', 
    border: '#4A704F', 
    btnBg: 'linear-gradient(135deg, #5e7e68 0%, #4A704F 100%)', 
    btnHover: 'linear-gradient(135deg, #4A704F 0%, #3d5a42 100%)' 
  },
  purple: { 
    bg: 'linear-gradient(135deg, #73927E 0%, #5e7e68 50%, #4A704F 100%)', 
    border: '#4A704F', 
    btnBg: 'linear-gradient(135deg, #5e7e68 0%, #4A704F 100%)', 
    btnHover: 'linear-gradient(135deg, #4A704F 0%, #3d5a42 100%)' 
  },
  amber: { 
    bg: 'linear-gradient(135deg, #73927E 0%, #5e7e68 50%, #4A704F 100%)', 
    border: '#4A704F', 
    btnBg: 'linear-gradient(135deg, #5e7e68 0%, #4A704F 100%)', 
    btnHover: 'linear-gradient(135deg, #4A704F 0%, #3d5a42 100%)' 
  },
};

const Card: React.FC<CardProps> = ({ title, subtitle, bullets = [], ctaHref = '#', logo, accent = 'pistachio' }) => {
  const { t } = useI18n();
  // Use accent color from prop, fallback to pistachio
  const style = ACCENT_STYLES[accent] || ACCENT_STYLES['pistachio'];

  return (
    <div
      className="cta-card"
      style={{
        background: 'white',
        border: `2px solid ${style.border}`,
        color: '#1f2937',
        borderRadius: 20,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        position: 'relative',
      }}
      onMouseEnter={e => { 
        e.currentTarget.style.transform = 'translateY(-8px)'; 
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.12)'; 
      }}
      onMouseLeave={e => { 
        e.currentTarget.style.transform = 'none'; 
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'; 
      }}
    >
      {logo && (
        <div style={{ 
          position: 'absolute', 
          top: 20, 
          left: 20, 
          background: style.bg, 
          padding: '10px 16px', 
          borderRadius: 25, 
          color: 'white', 
          fontSize: 14, 
          fontWeight: 700, 
          boxShadow: '0 3px 12px rgba(0,0,0,0.15)' 
        }}>
          {logo}
        </div>
      )}

      <div className="cta-card-content" style={{ padding: '2.5rem 2rem 1rem 2rem', textAlign: 'left', flexGrow: 1 }}>
        <h3 style={{ 
          fontSize: '1.5rem', 
          fontWeight: 800, 
          marginBottom: 16, 
          marginTop: logo ? 20 : 0, 
          color: style.border,
          lineHeight: 1.3
        }}>{title}</h3>
        {subtitle && <p style={{ 
          fontSize: '1.1rem', 
          fontWeight: 600, 
          marginBottom: 16, 
          color: '#6b7280' 
        }}>{subtitle}</p>}
        {bullets?.length > 0 && (
          <ul style={{ 
            marginTop: 12, 
            marginBottom: 8, 
            color: '#4b5563', 
            fontSize: 16, 
            listStyle: 'none', 
            padding: 0 
          }}>
            {bullets.map((b, i) => (
              <li key={i} style={{ 
                marginBottom: 8, 
                lineHeight: 1.6, 
                display: 'flex', 
                alignItems: 'flex-start',
                gap: 12
              }}>
                <span style={{ 
                  color: style.border, 
                  fontSize: 18, 
                  fontWeight: 'bold',
                  marginTop: 2
                }}>✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ padding: '1rem 2rem 2rem 2rem', textAlign: 'center' }}>
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta"
          style={{
            display: 'inline-block',
            width: '100%',
            background: style.bg,
            color: 'white',
            padding: '0.8rem 1.5rem',
            borderRadius: 12,
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '1.1rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            transition: 'all 0.2s ease',
            border: 'none',
          }}
          onMouseEnter={e => { 
            e.currentTarget.style.background = style.btnHover; 
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.15)';
          }}
          onMouseLeave={e => { 
            e.currentTarget.style.background = style.bg; 
            e.currentTarget.style.transform = 'none';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
          }}
        >
          {t('components.card.learnMore')}
        </a>
      </div>
    </div>
  );
};

export default Card;
