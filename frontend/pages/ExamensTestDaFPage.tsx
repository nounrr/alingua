import React, { useEffect, useState } from 'react';
import { SettingsService } from '../services/settingsService';
import Card from '../components/Card';

const ExamensTestDaFPage: React.FC = () => {
  const [finalExam, setFinalExam] = useState<{ url?: string; label?: string } | null>(null);
  useEffect(() => {
    const fetchSettings = async () => {
      const svc = new SettingsService();
      const settings = await svc.getSettings();
      if (settings?.final_exam_link && settings?.show_final_exam_btn) {
        setFinalExam({ url: settings.final_exam_link, label: settings.final_exam_label || 'Lien Examen Final' });
      }
    };
    fetchSettings();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900">NOUVEAUTÉ : Centre officiel TestDaF depuis le 15 mai 2025F</h1>
        <p className="text-slate-600 mt-2 max-w-3xl">
Le Studienkolleg Maroco-Allemand est désormais un centre officiel agréé par l’organisme G.A.S.T. (Gesellschaft für Akademische Studienvorbereitung und Testentwicklung e.V.) pour l’organisation du TestDaF ainsi que d’autres formats d’examens. Cela signifie que vous pouvez désormais passer ces examens directement dans nos locaux à Tanger.
Fondée en 2000 par plusieurs universités allemandes, G.A.S.T. est une association à but non lucratif reconnue comme l’un des principaux acteurs dans le domaine des tests linguistiques et académiques. Basée en Allemagne, elle est spécialisée dans la conception, la mise en œuvre et le contrôle qualité des examens de langue, en particulier à destination des candidats internationaux souhaitant poursuivre des études en Allemagne.        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {/* TestDaF */}
        <Card
          title="Passeport Pour Les Études En Allemagne"
          subtitle="Certification Reconnue :"
          bullets={[
            'Niveau B2 – C1 CECRL.',
            'Reconnu par toutes les universités en Allemagne.'
          ]}
          ctaHref="https://www.gast.de/de/produkte/pruefungen/test-deutsch-als-fremdsprache-testdaf"
          logo={<span className="font-semibold">TestDaF</span>}
          accent="pistachio"
        />

        {/* onSET */}
        <Card
          title="Évaluation Flexible Des Compétences"
          subtitle="Test en ligne adaptatif :"
          bullets={[
            'Évalue compréhension écrite et orale.',
            'Niveaux A2 à B2 CECRL.'
          ]}
          ctaHref="https://www.gast.de/de/produkte/pruefungen/online-spracheinstufungstest-onset"
          logo={<span className="font-semibold">onSET</span>}
          accent="teal"
        />

        {/* dMAT */}
        <Card
          title="Évaluez Votre Potentiel Pour Les Études De Master"
          bullets={[
            'Évaluation ciblée selon les disciplines.',
            'Aide à identifier les candidats les plus aptes.'
          ]}
          ctaHref="https://www.gast.de/de/produkte/pruefungen/digitaler-mastertest-dmat"
          logo={<span className="font-semibold">dMAT</span>}
          accent="purple"
        />

        {/* TestAS */}
        <Card
          title="Clé Pour Un Parcours Universitaire Adapté"
          bullets={[
            'Facilite l’accès aux universités allemandes',
            'Optimise vos chances d’admission'
          ]}
          ctaHref="https://www.gast.de/de/produkte/pruefungen/test-fuer-auslaendische-studierende-testas"
          logo={<span className="font-semibold">TestAS</span>}
          accent="amber"
        />
      </section>

      {/* Final Exam Link Button at the bottom */}
      {finalExam?.url && (
        <div className="mt-12 flex justify-center">
          <h1>Inscrivez-vous aux examens prochains !</h1>
          <a
            href={finalExam.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-3 bg-pistachio-dark text-white text-lg font-bold rounded-full shadow hover:bg-pistachio-light transition-colors"
          >
            {finalExam.label || 'Lien Examen Final'}
          </a>
        </div>
      )}
    </div>
  );
};

export default ExamensTestDaFPage;
