
import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import Card from '../components/Card';
import { SettingsService } from '../services/settingsService';

const TestFinalPage = () => {
  const { t } = useI18n();
  const [activeNav, setActiveNav] = useState('testdaf');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [examButtons, setExamButtons] = useState([]);
  const [examLoading, setExamLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
    const fetchSettings = async () => {
      setExamLoading(true);
      setError(null);
      try {
        const svc = new SettingsService();
        const settingsArr = await svc.getSettings();
        if (Array.isArray(settingsArr)) {
          setExamButtons(settingsArr);
        } else {
          setExamButtons([]);
        }
        console.log('Exam buttons from SettingsService:', settingsArr);
      } catch (e) {
        setError(e?.message || t('testFinal.exams.loadError'));
      } finally {
        setExamLoading(false);
      }
    };
    fetchSettings();
  }, []);
  const containerRef = useRef(null);
  const scrollHandlerRef = useRef(null);

  const toggleMobileMenu = () => setMobileMenuOpen(v => !v);
  const navTo = (path, navKey) => (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (navKey) setActiveNav(navKey);
    setMobileMenuOpen(false);
    // Use hash navigation to integrate with app router
    if (path && path.startsWith && path.startsWith('#')) window.location.hash = path;
    else window.location.hash = `#${path}`;
  };

  const handleImageError = (e) => {
    const img = e && e.currentTarget ? e.currentTarget : (e && e.target) || null;
    if (img && img.src !== undefined) img.src = 'images/fallback.png';
  };

  useEffect(() => {
  const root = containerRef.current;
    if (!root) return;

    // shadow header on scroll
    const scrollHandler = () => {
      const header = root.querySelector('.header');
      if (!header) return;
      if (window.scrollY > 100) header.classList.add('header-shadow');
      else header.classList.remove('header-shadow');
    };
    scrollHandlerRef.current = scrollHandler;
    window.addEventListener('scroll', scrollHandler);

    // Animate cards and buttons similar to the original
    const floatingCards = root.querySelectorAll('.floating-card');
    floatingCards.forEach((card, i) => {
      try { card.style.animationDelay = `${i * 0.25}s`; } catch (e) { /* ignore */ }
    });

    const cards = root.querySelectorAll('.exam-card, .cta-card');
    cards.forEach((card, index) => {
      setTimeout(() => { try { card.classList.add('animate-card'); } catch(e){} }, index * 200);
      card.addEventListener('mouseenter', () => {
        try { card.style.transform = 'translateY(-5px)'; card.style.transition = 'transform 0.3s ease'; } catch(e){}
      });
      card.addEventListener('mouseleave', () => { try { card.style.transform = 'translateY(0)'; } catch(e){} });
    });

    const ctaImages = root.querySelectorAll('.cta-card img');
    ctaImages.forEach((img, index) => setTimeout(() => img.classList.add('zoomIn'), index * 300));

    const buttons = root.querySelectorAll('.btn');
    buttons.forEach((btn, index) => setTimeout(() => btn.classList.add('animate-bounce'), index * 400));

    const header = root.querySelector('.header');
    setTimeout(() => header?.classList.add('animate-fade-in'), 100);

    return () => {
      window.removeEventListener('scroll', scrollHandler);
    };
  }, []);

  return (
    <div ref={containerRef} className="testfinal-page">
      <style>{`
/* Reset & Base */
* { box-sizing: border-box; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 1rem; }
.header { background: white; border-bottom: 1px solid #e5e7eb; padding: 0.75rem 0; position: sticky; top: 0; z-index: 100; transition: box-shadow 0.3s ease; }
.header-shadow { box-shadow: 0 2px 0px rgba(0, 0, 0, 0.1); }
.header-content { display:flex; align-items:center; justify-content:space-between; }
.logo { display:flex; align-items:center; gap:0.5rem; }
.logo-img { height:46px; width:106px; background:#73927E; display:block; }
.nav { display:flex; align-items:center; gap:2rem; }
.nav a { text-decoration:none; color:#000000; transition:color 0.3s; }
.nav a:hover, .nav a.active { color:#5e7e68; font-weight:500; }
.header-actions { display:flex; align-items:center; gap:1.5rem; }
.phone { font-size:0.875rem; color:#000000; }
.btn { padding:0.75rem 1.5rem; border:none; border-radius:0.375rem; cursor:pointer; font-weight:500; transition:all 0.3s; text-decoration:none; display:inline-block; text-align:center; }
.btn-primary { background:#73927E; color:white; }
.btn-primary:hover { background:#5e7e68; }
.btn-secondary { background:#5e7e68; color:white; }
.btn-secondary:hover { background:#73927E; }
.mobile-menu-btn { display:none; background:none; border:none; font-size:1.5rem; cursor:pointer; }
.hero { background:#CFD9D2; padding:8rem 0; position:relative; overflow:hidden; }
.hero-content { display:grid; grid-template-columns:1fr 1fr; gap:3rem; align-items:center; }
.hero-text h1 { font-size:3.5rem; font-weight:700; margin-bottom:1rem; }
.hero-text .highlight { color:#5e7e68; }
.hero-text p { font-size:2.1rem; margin-bottom:1.5rem; }
.hero-buttons { display:flex; gap:1rem; }
.hero-image img { width:106%; max-width:532px; height:auto; border-radius:0.5rem; }
.floating-card { position:absolute; background:white; border-radius:0.5rem; box-shadow:0 10px 25px rgba(0,0,0,0.1); padding:1rem; z-index:10; will-change:transform; }
.floating-card-1 { top:-20px; left:-30px; }
.floating-card-2 { top:60px; right:-30px; max-width:200px; }
.floating-card-3 { bottom:20px; left:10px; }
.floating-card-4 { bottom:60px; right:-20px; max-width:180px; }
.card-stat { display:flex; align-items:center; gap:0.75rem; }
.card-stat-icon { width:2rem; height:2rem; color:#73927E; }
.card-stat-number { font-weight:bold; font-size:1.25rem; }
.card-stat-text { font-size:0.875rem; color:#73927E; }
.card-checklist { font-size:0.875rem; }
.card-checklist-item { display:flex; align-items:center; gap:0.5rem; margin-bottom:0.25rem; }
.check-icon { width:1rem; height:1rem; color:#10b981; }
.exam-dates { padding:4rem 0; background:white; text-align:center; }
.exam-dates h2 { font-size:2rem; font-weight:bold; color:#fffff; }
.exam-cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(250px,1fr)); gap:2rem; }
.exam-card { background:#73927E; color:white; padding:1rem; border-radius:0.5rem; text-align:center; opacity:0; animation:fadeSlideUp 0.8s ease forwards; box-shadow:0 4px 6px rgba(0,0,0,0.1); }
.exam-card h3 { font-size:1.25rem; margin-bottom:1rem; }
.exam-card .date { font-size:1.5rem; font-weight:bold; }
.cta-section { padding:4rem 0; background:#CFD9D2; }
.cta-section h2 { font-size:2rem; font-weight:700; color:#5e7e68; text-align:center; margin-bottom:3rem; }
.cta-cards { display:grid; grid-template-columns:repeat(auto-fit, minmax(400px,1fr)); gap:2rem; justify-content:center; }
.cta-card { background:#73927E; color:white; border-radius:0.5rem; overflow:hidden; border:3px solid #4A704F; position:relative; box-shadow:0 4px 6px rgba(0,0,0,0.1); display:flex; flex-direction:column; height:100%; }
.cta-card-content { padding:1.5rem; text-align:center; flex-grow:1; }
.cta-image1 { border-radius:10px; object-fit:cover; width:100%; height:250px; align-self:flex-end; }
.cta-image2 { border-radius:0.5rem; object-fit:contain; width:80%; height:250px; align-self:flex-end; }
.btn-cta { background:#4A704F; color:white; border-radius:0.25rem; padding:0.5rem 1rem; display:inline-block; text-decoration:none; font-weight:600; margin:1rem auto; display:block; width:250px; }
.btn-cta:hover { background:#3d5a42; }
.footer { background:#73927E; color:white; padding:3rem 0 1rem; }
.footer-content { display:grid; grid-template-columns:repeat(auto-fit, minmax(200px,1fr)); gap:1.5rem; margin-bottom:1.5rem; }
.footer-section h4 { font-weight:600; margin-bottom:1rem; }
.footer-section p, .footer-section li { font-size:0.875rem; color:#e5e7eb; margin-bottom:0.75rem; }
.footer-section ul { list-style:none; }
.footer-section a { color:#e5e7eb; text-decoration:none; }
.footer-section a:hover { color:white; }
.social-links { display:flex; gap:0.75rem; margin-top:1rem; }
.social-link { width:2rem; height:2rem; background:white; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#73927E; text-decoration:none; font-weight:bold; }
.footer-bottom { border-top:1px solid rgba(255,255,255,0.2); padding-top:2rem; text-align:center; font-size:0.875rem; }
@keyframes fadeSlideUp { 0% { opacity:0; transform:translateY(20px); } 100% { opacity:1; transform:translateY(0); } }
@keyframes bounce { 0%,20%,50%,80%,100% { transform:translateY(0); } 40% { transform:translateY(-10px); } 60% { transform:translateY(-5px); } }
.animate-card { animation:fadeSlideUp 0.8s ease forwards; }
.animate-bounce { animation:bounce 1.5s ease; }
.animate-fade-in { animation:fadeIn 0.5s ease forwards; }
@media (max-width:768px) { .nav { display:none; } .nav-mobile-open { display:flex !important; position:absolute; top:100%; left:0; right:0; background:white; flex-direction:column; padding:1rem; box-shadow:0 4px 6px rgba(0,0,0,0.1); } .mobile-menu-btn { display:block; } .hero-content { grid-template-columns:1fr; text-align:center; } .hero-text h1 { font-size:2rem; } .hero-buttons { justify-content:center; } .floating-card { position:static; margin:1rem auto; max-width:300px; } .cta-cards { grid-template-columns:1fr; } .header-actions .phone { display:none; } }
@media (max-width:480px) { .hero-buttons { flex-direction:column; } .exam-cards { grid-template-columns:1fr; } .hero-buttons .btn { width:100%; margin-bottom:0.5rem; } .hero-text h1 { font-size:1.8rem; } }
`}</style>

      <div >
        {/* <header className="header">
            <div className="container">
          <div className="header-content">
            <div className="logo">
              <img src="imge/logoalinga.png" alt="Logo Alingua" className="logo-img" loading="lazy" onError={handleImageError} />
            </div>

            <nav className={`nav ${mobileMenuOpen ? 'nav-mobile-open' : ''}`}>
              <a href="#/" className={activeNav === 'accueil' ? 'active' : ''} onClick={navTo('#/', 'accueil')}>Accueil</a>
              <a href="#/apropos" className={activeNav === 'apropos' ? 'active' : ''} onClick={navTo('#/apropos', 'apropos')}>À Propos</a>
              <a href="#/telc" className={activeNav === 'telc' ? 'active' : ''} onClick={navTo('#/telc', 'telc')}>TELC</a>
              <a href="#/courses" className={activeNav === 'cours' ? 'active' : ''} onClick={navTo('#/courses', 'cours')}>Nos Cours ▼</a>
              <a href="#/faq" className={activeNav === 'faq' ? 'active' : ''} onClick={navTo('#/faq', 'faq')}>FAQ</a>
              <a href="#/examens-testdaf" className={activeNav === 'testdaf' ? 'active' : ''} onClick={navTo('#/examens-testdaf', 'testdaf')}>TestDAF</a>
              <a href="#/contact" className={activeNav === 'contact' ? 'active' : ''} onClick={navTo('#/contact', 'contact')}>Contact</a>
            </nav>

            <div className="header-actions">
              <div className="phone">📞 07 20 97 55 25</div>
              <a href="#/pre-inscription" className="btn btn-primary" onClick={navTo('#/pre-inscription')}>Pré-Inscription</a>
            </div>

            <button className="mobile-menu-btn" onClick={toggleMobileMenu} aria-label="Toggle mobile menu" aria-expanded={mobileMenuOpen}>☰</button>
          </div>
          </div>
        </header> */}

        <section className="hero">
            <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>{t('testFinal.hero.titleMain')}<span className="highlight">{t('testFinal.hero.titleHighlight')}</span></h1>
              <p>{t('testFinal.hero.subtitle')}</p>
              <div className="hero-buttons">
                <a
                  href="https://alingua.ma/contact/"
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >{t('testFinal.hero.ctaContact')}</a>
                <a href="#/inscription" className="btn btn-secondary" onClick={e => {
                  e.preventDefault();
                  const section = document.querySelector('.exam-dates');
                  if (section) section.scrollIntoView({ behavior: 'smooth' });
                }}>{t('testFinal.hero.ctaRegister')}</a>
              </div>
            </div>

            <div className="hero-image">
              <img src="imge/TestDAF.png" alt="Student with graduation cap" loading="lazy" onError={handleImageError} />

              <div className="floating-card floating-card-1">
                <div className="card-stat">
                  <div className="card-stat-icon">📚</div>
                  <div>
                    <div className="card-stat-number">10+</div>
                    <div className="card-stat-text">{t('testFinal.stats.qualifiedTeachers')}</div>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-card-2">
                <div className="card-checklist">
                  <div className="card-checklist-item"><span className="check-icon">✓</span><span>{t('testFinal.stats.highQualityCourses')}</span></div>
                  <div className="card-checklist-item"><span className="check-icon">✓</span><span>{t('testFinal.stats.interactiveMethods')}</span></div>
                </div>
              </div>

              <div className="floating-card floating-card-3">
                <div className="card-stat">
                  <div className="card-stat-icon">👥</div>
                  <div>
                    <div className="card-stat-number">120+</div>
                    <div className="card-stat-text">{t('testFinal.stats.trainedStudents')}</div>
                  </div>
                </div>
              </div>

              <div className="floating-card floating-card-4">
                <div className="card-checklist">
                  <div className="card-checklist-item"><span className="check-icon">✓</span><span>{t('testFinal.stats.variedCourses')}</span></div>
                  <div className="card-checklist-item"><span className="check-icon">✓</span><span>{t('testFinal.stats.scheduleFlexibility')}</span></div>
                </div>
              </div>

            </div>
          </div>
          </div>
        </section>

        <section className="exam-dates">
          <div className="container">
            <h2>{t('testFinal.exams.title')}</h2>
            <div className="exam-cards">
              {/* Debug: show raw examButtons array */}
             
              {examLoading ? (
                <div className="text-slate-400">{t('testFinal.exams.loading')}</div>
              ) : (() => {
                const validButtons = Array.isArray(examButtons)
                  ? examButtons.filter(btn => btn.final_exam_label && btn.final_exam_link && btn.show_final_exam_btn)
                  : [];
                if (validButtons.length === 0) {
                  if (Array.isArray(examButtons) && examButtons.length > 0) {
                    return <div className="text-red-500">{t('testFinal.exams.invalidData')}</div>;
                  }
                  return <div className="text-slate-400">{t('testFinal.exams.none')}</div>;
                }
                return validButtons.map((btn) => (
                  <a
                    className="exam-card"
                    key={btn.id || btn.final_exam_label}
                    href={btn.final_exam_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <h2 style={{color: '#FFFFFF'}}>{btn.final_exam_label}</h2>
          
                  </a>
                ));
              })()}
            </div>

            {/* Cards grid copied from ExamensTestDaFPage */}
            <div className="mt-8">
              <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <Card
                  title={t('testFinal.cards.testdaf.title')}
                  subtitle={t('testFinal.cards.testdaf.subtitle')}
                  bullets={[t('testFinal.cards.testdaf.bullet1'), t('testFinal.cards.testdaf.bullet2')]} 
                  ctaHref="https://www.gast.de/de/produkte/pruefungen/test-deutsch-als-fremdsprache-testdaf"
                  logo={<span className="font-semibold">TestDaF</span>}
                  accent="pistachio"
                />

                <Card
                  title={t('testFinal.cards.onset.title')}
                  subtitle={t('testFinal.cards.onset.subtitle')}
                  bullets={[t('testFinal.cards.onset.bullet1'), t('testFinal.cards.onset.bullet2')]} 
                  ctaHref="https://www.gast.de/de/produkte/pruefungen/online-spracheinstufungstest-onset"
                  logo={<span className="font-semibold">onSET</span>}
                  accent="teal"
                />

                <Card
                  title={t('testFinal.cards.dmat.title')}
                  bullets={[t('testFinal.cards.dmat.bullet1'), t('testFinal.cards.dmat.bullet2')]} 
                  ctaHref="https://www.gast.de/de/produkte/pruefungen/digitaler-mastertest-dmat"
                  logo={<span className="font-semibold">dMAT</span>}
                  accent="purple"
                />

                <Card
                  title={t('testFinal.cards.testas.title')}
                  bullets={[t('testFinal.cards.testas.bullet1'), t('testFinal.cards.testas.bullet2')]} 
                  ctaHref="https://www.gast.de/de/produ..."
                  logo={<span className="font-semibold">TestAS</span>}
                  accent="amber"
                />
              </section>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <h2>{t('testFinal.ctaSection.title')}</h2>
            <div className="cta-cards">
              <div className="cta-card">
                <div className="cta-card-content">
                  <h3>{t('testFinal.ctaSection.preparationCardTitle')}</h3>
                </div>
                <img src="imge/Commencez.png" alt="Group of students" className="cta-image1" onError={handleImageError} />
              </div>

              <div className="cta-card">
                <div className="cta-card-content">
                  <h3>{t('testFinal.ctaSection.examCardTitle')}</h3>
                </div>
                <img src="imge/Examens.png" alt="Student studying" className="cta-image2" loading="lazy" onError={handleImageError} />
              </div>

              <a
                href="#/revisions"
                className="btn btn-cta"
                onClick={navTo('#/revisions')}
              >{t('testFinal.ctaSection.prepareButton')}</a>
              <a
                href="#exam-dates"
                className="btn btn-cta"
                onClick={e => {
                  e.preventDefault();
                  const section = document.querySelector('.exam-dates');
                  if (section) section.scrollIntoView({ behavior: 'smooth' });
                }}
              >{t('testFinal.ctaSection.registerButton')}</a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <div className="logo"><img src="imge/logo-alinga.png" alt="Logo Alingua" className="logo-img" loading="lazy" onError={handleImageError} /></div>
                <p>{t('testFinal.footer.description')}</p>
              </div>

              <div className="footer-section">
                <h4>{t('testFinal.footer.quickLinksTitle')}</h4>
                <ul>
                  <li><a href="#/cours/online">{t('courses.online')}</a></li>
                  <li><a href="#/cours/presence">{t('courses.inPerson')}</a></li>
                  <li><a href="#/revisions">{t('nav.revisions')}</a></li>
                </ul>
              </div>

              <div className="footer-section">
                <h4>{t('testFinal.footer.contactTitle')}</h4>
                <p>{t('testFinal.footer.addressLine1')}</p>
                <p>{t('testFinal.footer.addressLine2')}</p>
                <p>{t('testFinal.footer.phone')}</p>
                <p>{t('testFinal.footer.email')}</p>
              </div>
            </div>

            <div className="footer-bottom">
              <p>{t('testFinal.footer.bottomNote')}</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default TestFinalPage;