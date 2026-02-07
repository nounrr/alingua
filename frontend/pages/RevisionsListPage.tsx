import React, { useState, useMemo, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { selectRevisions } from '../store/slices/revisionsSlice';
import { selectInstructors } from '../store/slices/userSlice';
import RevisionCard from '../components/RevisionCard';
import BackArrowIcon from '../components/icons/BackArrowIcon';
import { useI18n } from '../i18n/I18nProvider';

// AdaptedRevision shape is what RevisionCard expects mostly; if not we adapt inline
import type { AdaptedRevision } from '../services/revisionService';
import { getCourseImageUrl } from '../services/baseApi';

const RevisionsListPage: React.FC = () => {
  const { t } = useI18n();
  // Utiliser directement les sélecteurs Redux (pas de refetch)
  const revisionsState = useSelector(selectRevisions);
  const usersState = useSelector(selectInstructors);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Déterminer si les données sont disponibles
  const isDataAvailable = revisionsState.length > 0;

  // Build instructor map from usersState (instructors directly from Redux)
  const instructorMap = useMemo(() => {
    const map: Record<number, { fullName: string }> = {};
    usersState.forEach((u: any) => {
      const full = [u.firstName, u.lastName].filter(Boolean).join(' ');
  map[u.id] = { fullName: full || t('common.instructor') };
    });
    // Also merge from localStorage cache (legacy) if missing
    try {
      const cached = JSON.parse(localStorage.getItem('profs') || '[]');
      cached.forEach((c: any) => {
        if (c.id && !map[c.id]) {
          map[Number(c.id)] = { fullName: c.name || c.fullName || t('common.instructor') };
        }
      });
    } catch {}
    return map;
  }, [usersState]);

  // Convertir et filtrer les révisions qui ont au moins une modalité active
  const revisions = (revisionsState as AdaptedRevision[])
    .map(r => ({
      ...r,
      imageUrl: getCourseImageUrl(r.imageUrl),
      modalities: r.modalities.map(group => ({
        ...group,
        options: group.options.filter(opt => opt.status === 'active').map(opt => ({
          ...opt,
          instructorName: opt.instructorName || (opt.instructorId ? instructorMap[opt.instructorId]?.fullName : undefined)
        }))
      })).filter(group => group.options.length > 0) // Garde seulement les groupes avec des options actives
    }))
    .filter(r => r.modalities.length > 0); // Garde seulement les révisions avec au moins une modalité active

  // Debug: detect missing names
  useEffect(() => {
    const missing: number[] = [];
    revisions.forEach(rev => rev.modalities.forEach(m => m.options.forEach(o => {
      if (o.instructorId && !o.instructorName) missing.push(o.instructorId);
    })));
    if (missing.length) {
      console.warn('[RevisionsList] Missing instructor names for IDs:', Array.from(new Set(missing)));
    }
  }, [revisions]);

  // Populate instructor cache similar to courses so RevisionCard can resolve names
  useEffect(() => {
    // Refresh localStorage cache with enriched instructor names (temporary legacy support)
    try {
      const cache: Record<string, any> = {};
      revisions.forEach(rev => {
        rev.modalities.forEach(m => m.options.forEach(o => {
          if (o.instructorId && o.instructorName) {
            const key = o.instructorId.toString();
            if (!cache[key]) {
              cache[key] = {
                id: key,
                name: o.instructorName,
                imageUrl: 'https://i.pravatar.cc/150?u=' + key,
                email: ''
              };
            }
          }
        }));
      });
      localStorage.setItem('profs', JSON.stringify(Object.values(cache)));
    } catch {}
  }, [revisions]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const displayedRevisions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return revisions;
    return revisions.filter(r =>
      r.title.toLowerCase().includes(q) ||
      r.shortDescription.toLowerCase().includes(q)
    );
  }, [revisions, searchQuery]);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="relative mb-8 flex justify-center items-center">
         <a 
            href="#/" 
            onClick={(e) => handleNav(e, '#/')} 
            className="absolute left-0 text-slate-500 hover:text-slate-900 transition-colors p-2 rounded-full hover:bg-slate-100"
            aria-label={t('common.backToHome')}
          >
            <BackArrowIcon className="w-6 h-6" />
        </a>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 text-center">{t('revisionsPg.title')}</h1>
      </div>

      <div className="mb-10 max-w-lg mx-auto">
        <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4">
                <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
            </span>
            <input
              type="text"
              placeholder={t('revisionsPg.searchPlaceholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pistachio-dark focus:border-transparent transition-shadow"
              aria-label={t('revisionsPg.searchPlaceholder')}
            />
        </div>
      </div>
      
      {!isDataAvailable && (
        <p className="text-center text-slate-600">{t('revisionsPg.loading')}</p>
      )}
      
      {isDataAvailable && displayedRevisions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedRevisions.map(revision => (
            <RevisionCard key={revision.id} revision={revision as any} />
          ))}
        </div>
      )}
      
      {isDataAvailable && displayedRevisions.length === 0 && (
        <p className="text-center text-slate-600">
          {searchQuery ? t('revisionsPg.noneForQuery', { q: searchQuery }) : t('revisionsPg.noneAvailable')}
        </p>
      )}
    </div>
  );
};

export default RevisionsListPage;