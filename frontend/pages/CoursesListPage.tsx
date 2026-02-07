import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import CourseCard from '../components/CourseCard';
import { 
  fetchCoursesAsync, 
  selectFilteredCourses, 
  selectCoursesLoading, 
  selectCoursesError,
  setSearchQuery,
  setFilters,
  selectSearchQuery,
  selectCoursesFilters,
  Course as NewCourse
} from '../store/slices/coursesSlice';
import { Course as OldCourse } from '../data/courses';
import { getCourseImageUrl } from '../services/baseApi';
import { AppDispatch } from '../store';
import BackArrowIcon from '../components/icons/BackArrowIcon';
import { useI18n } from '../i18n/I18nProvider';

// Adapter function to convert new Course structure to old CourseCard expected structure.
// It also attempts to populate a temporary localStorage 'profs' cache so existing CourseCard logic can resolve names.
const adaptCourseForCard = (course: NewCourse): OldCourse => {
  try {
    // Collect instructor entries from API structure (group.instructor may exist)
    const existing = JSON.parse(localStorage.getItem('profs') || '[]');
    const byId: Record<string, any> = {};
    existing.forEach((p: any) => { byId[p.id] = p; });
    course.groups.forEach(g => {
      if (g.instructor && g.instructor.id) {
        const fullId = g.instructor.id.toString();
        if (!byId[fullId]) {
          byId[fullId] = {
            id: fullId,
            name: `${g.instructor.firstName} ${g.instructor.lastName}`.trim(),
            imageUrl: g.instructor.profilePicture ? g.instructor.profilePicture : 'https://i.pravatar.cc/150?u=' + fullId,
            email: g.instructor.email || ''
          };
        }
      }
    });
    const updated = Object.values(byId);
    localStorage.setItem('profs', JSON.stringify(updated));
  } catch (e) {
    // ignore caching errors
  }

  return {
    id: course.id.toString(),
    type: course.type,
    title: course.title,
    shortDescription: course.short_description,
    description: course.description,
    imageUrl: getCourseImageUrl(course.image_url),
    groups: course.groups.map(group => ({
      day: group.day,
      time: group.time,
      price: group.price,
      instructorId: group.instructor_id.toString(),
      meetingLink: group.meeting_link,
    })),
    durationMonths: course.duration_months,
    sessionsPerMonth: course.sessions_per_month,
  };
};

const CoursesListPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useI18n();
  
  // Redux state
  const allFilteredCourses = useSelector(selectFilteredCourses);
  const isLoading = useSelector(selectCoursesLoading);
  const error = useSelector(selectCoursesError);
  const searchQuery = useSelector(selectSearchQuery);
  const currentFilters = useSelector(selectCoursesFilters);
  
  // Filtrer les cours qui ont au moins un groupe actif
  const filteredCourses = allFilteredCourses.filter(course => {
    const activeGroups = course.groups.filter(group => group.status === 'active');
    return activeGroups.length > 0;
  });
  
  // Get course type from URL hash
  const hash = window.location.hash;
  const courseType = hash.includes('in-person') ? 'in-person' : 'online';
  const title = courseType === 'in-person' ? t('courses.inPerson') : t('courses.online');

  const firstLoadRef = React.useRef(false);
  console.log('?? CoursesListPage render: courses length =', filteredCourses.length);
  useEffect(() => {
    if (!firstLoadRef.current) {
      firstLoadRef.current = true;
      console.log('?? CoursesListPage mounted. Hash:', window.location.hash);
      const filters = { ...currentFilters, type: courseType };
      console.log('?? Dispatch setFilters:', filters);
      dispatch(setFilters(filters));
      // Utiliser seulement les données Redux déjà chargées (pas de fetch)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseType]);
  // Track length globally for debugging
  (window as any).__APP_LAST_COURSES_LENGTH__ = filteredCourses.length;

  const handleSearchChange = (query: string) => {
    dispatch(setSearchQuery(query));
  };

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="flex justify-center items-center min-h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pistachio-dark"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-6 py-12">
        <div className="flex justify-center items-center min-h-96">
          <div className="text-center">
            <p className="text-red-600 mb-4">Error loading courses: {error}</p>
            <p className="text-slate-600">Please try refreshing the page.</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoading && filteredCourses.length === 0) {
    console.log('?? No courses after fetch. isLoading=', isLoading, 'error=', error);
  }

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
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 text-center">{title}</h1>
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
        placeholder={t('common.search', { title })}
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-300 rounded-full focus:outline-none focus:ring-2 focus:ring-pistachio-dark focus:border-transparent transition-shadow"
        aria-label={t('common.search', { title })}
            />
        </div>
      </div>

      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={adaptCourseForCard(course)} />
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-600">
            {searchQuery ? t('courses.noneForQuery', { q: searchQuery }) : t('courses.noneInCategory')}
        </p>
      )}
    </div>
  );
};

export default CoursesListPage;
