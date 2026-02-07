import React, { useEffect } from 'react';
import { CalendarIcon } from '../components/icons/CalendarIcon';
// Remove static data usage; leverage Redux slice
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../store';
import {
  fetchCourseByIdAsync,
  selectSelectedCourse,
  selectCoursesLoading,
  selectCoursesError,
  clearSelectedCourse
} from '../store/slices/coursesSlice';
import BackArrowIcon from '../components/icons/BackArrowIcon';
import { getCourseImageUrl } from '../services/baseApi';
import { useI18n } from '../i18n/I18nProvider';
// Placeholder instructor mapping (replace with real API join later)
interface SimpleInstructor { id: number; name: string; imageUrl?: string | null }

// Enrollment/payment interfaces removed pending future API integration.


const CourseDetailPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { t } = useI18n();
  const courseData = useSelector(selectSelectedCourse);
  const isLoading = useSelector(selectCoursesLoading);
  const loadError = useSelector(selectCoursesError);
  
  useEffect(() => {
    const courseIdRaw = window.location.hash.split('/').pop();
    const id = courseIdRaw ? parseInt(courseIdRaw, 10) : NaN;
    if (!id || isNaN(id)) return;
    dispatch(fetchCourseByIdAsync(id));
    return () => { dispatch(clearSelectedCourse()); };
  }, [dispatch, window.location.hash]);

  // NOTE: Instructor aggregation removed; will reintroduce once backend provides dedicated instructors endpoint.


  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const handleEnroll = (group: any) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    // Store selection to retrieve after auth/confirmation
    sessionStorage.setItem('enrollmentType', 'course');
    if (courseData) {
      sessionStorage.setItem('enrollmentItemId', String((courseData as any).id));
    }
    sessionStorage.setItem('enrollmentGroup', JSON.stringify(group));

    if (isAuthenticated) {
      window.location.hash = '#/confirmation';
    } else {
      sessionStorage.setItem('enrollmentFlow', 'true');
      window.location.hash = '#/signup';
    }
  };

  // Payment status UI removed until enrollment is migrated to API.


  if (isLoading) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">{t('common.loadingList', { title: t('nav.courses') })}</h1>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900">{t('common.error')}</h1>
        <p className="text-slate-600 mt-4">{loadError}</p>
        <a 
          href="#/courses" 
          onClick={(e) => handleNav(e, '#/courses')} 
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
        >
          <BackArrowIcon className="w-5 h-5" />
          <span>{t('courses.backToCourses')}</span>
        </a>
      </div>
    );
  }

  if (!courseData) {
    return (
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-900">{t('courses.notFoundTitle')}</h1>
        <p className="text-slate-600 mt-4">{t('courses.notFoundBody')}</p>
        <a 
          href="#/courses" 
          onClick={(e) => handleNav(e, '#/courses')} 
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
        >
          <BackArrowIcon className="w-5 h-5" />
          <span>{t('courses.backToCourses')}</span>
        </a>
      </div>
    );
  }

  return (
    <div className="">
      <div className="h-64 md:h-96 w-full overflow-hidden">
  <img src={getCourseImageUrl((courseData as any).image_url)} alt={courseData.title} className="w-full h-full object-cover" />
      </div>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <a 
            href={`#/courses/${courseData.type}`} 
            onClick={(e) => handleNav(e, `#/courses/${courseData.type}`)} 
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-8 transition-colors"
          >
            <BackArrowIcon className="w-5 h-5" />
            {t('courses.backToAll')}
          </a>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">{courseData.title}</h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">{courseData.description}</p>

           <div className="flex flex-wrap gap-4 text-center my-8 p-6 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex-1 min-w-[120px]">
                <p className="text-3xl font-bold text-pistachio-dark">{(courseData as any).duration_months}</p>
                <p className="text-sm text-slate-600">{t('common.monthsDuration')}</p>
              </div>
               <div className="flex-1 min-w-[120px]">
                <p className="text-3xl font-bold text-pistachio-dark">{(courseData as any).sessions_per_month}</p>
                <p className="text-sm text-slate-600">{t('common.sessionsPerMonth')}</p>
              </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">{t('courses.scheduleGroups')}</h2>
              <div className="space-y-4">
                {courseData.groups?.map((group: any) => {
                    const instructor = group.instructor ? { name: `${group.instructor.firstName} ${group.instructor.lastName}` } : undefined;
                    const isActive = group.status === 'active';
                    const isFull = group.status === 'full';
                    const isInactive = group.status === 'inactive';
                    
                    return (
                      <div key={group.day + group.time} className={`flex flex-col sm:flex-row items-center justify-between p-6 rounded-xl shadow-sm border gap-4 ${
                        isActive ? 'bg-white border-slate-200' : 
                        isFull ? 'bg-red-50 border-red-200' : 
                        'bg-gray-50 border-gray-300'
                      }`}>
                        <div className="flex items-center mb-4 sm:mb-0 w-full sm:w-auto">
                          <CalendarIcon className="w-8 h-8 text-pistachio-dark mr-4" />
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-semibold text-slate-800">{group.day}</p>
                              {!isActive && (
                                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                  isFull ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                                }`}>
                                  {isFull ? t('common.full') : t('common.inactive')}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-slate-600">{group.time}</p>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          {instructor && (
                            <div className="flex items-center gap-2 text-sm">
                              <span className="font-medium text-slate-700">{instructor.name}</span>
                            </div>
                          )}
                          <div className="text-xl font-bold text-slate-800">
                            {t('common.pricePerMonth', { price: Number(group.price).toLocaleString('de-DE') })}
                          </div>
                          <button 
                            onClick={() => handleEnroll(group)}
                            disabled={!isActive}
                            className={`px-6 py-2 text-sm font-semibold rounded-full shadow-sm transition-all duration-300 ${
                              isActive 
                                ? 'text-white bg-pistachio-dark hover:bg-lime-900 hover:shadow-md transform hover:-translate-y-0.5' 
                                : 'text-gray-500 bg-gray-300 cursor-not-allowed'
                            }`}
                          >
                            {isFull ? t('common.full') : isInactive ? t('common.unavailable') : t('common.enroll')}
                          </button>
                        </div>
                      </div>
                    )
                })}
              </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;