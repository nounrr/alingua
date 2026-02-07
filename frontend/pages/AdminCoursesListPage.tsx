import React, { useEffect, useState, useMemo } from 'react';
import AdminLayout from '../components/admin/AdminLayout';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCoursesAsync,
  deleteCourseAsync,
  selectCoursesLoading,
  selectCoursesError,
  selectFilteredCourses,
  setSearchQuery,
  setFilters,
  selectSearchQuery,
  selectCoursesFilters
} from '../store/slices/coursesSlice';
import { AppDispatch } from '../store';

const AdminCoursesListPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const isLoading = useSelector(selectCoursesLoading);
  const error = useSelector(selectCoursesError);
  const courses = useSelector(selectFilteredCourses);
  const searchQuery = useSelector(selectSearchQuery);
  const filters = useSelector(selectCoursesFilters);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Fetch initial courses
  useEffect(() => {
    // Ensure active courses shown by default
    if (!filters.status) {
      dispatch(setFilters({ ...filters, status: 'active' }));
    }
    // Utiliser seulement les données Redux déjà chargées (pas de fetch)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    window.location.hash = path;
  };

  const handleDelete = (id: number) => {
    setConfirmDeleteId(id);
  };

  const confirmDelete = () => {
    if (confirmDeleteId !== null) {
      dispatch(deleteCourseAsync(confirmDeleteId));
      setConfirmDeleteId(null);
    }
  };

  const cancelDelete = () => setConfirmDeleteId(null);

  const displayedCourses = useMemo(() => {
    return courses;
  }, [courses]);

  return (
    <AdminLayout>
      <div className="bg-white p-4 md:p-8 rounded-xl shadow-lg">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
          <h2 className="text-2xl font-bold text-slate-800">Courses</h2>
          <div className="flex flex-wrap gap-3 items-center">
            <select
              value={filters.status || ''}
              onChange={(e) => dispatch(setFilters({ ...filters, status: e.target.value as any }))}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={filters.type || ''}
              onChange={(e) => dispatch(setFilters({ ...filters, type: e.target.value as any }))}
              className="border border-slate-300 rounded-md px-3 py-2 text-sm"
            >
              <option value="">All Types</option>
              <option value="in-person">In-Person</option>
              <option value="online">Online</option>
            </select>
            <a 
              href="#/admin/courses/new" 
              onClick={(e) => handleNav(e, '#/admin/courses/new')} 
              className="px-4 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
            >
              + Add Course
            </a>
          </div>
        </div>

        <div className="mb-6">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-4">
              <svg className="w-5 h-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              className="w-full pl-12 pr-4 py-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pistachio-dark focus:border-transparent transition-shadow"
              aria-label="Search courses"
            />
          </div>
        </div>

        {isLoading && (
          <div className="py-12 text-center text-slate-500">Loading courses...</div>
        )}

        {error && !isLoading && (
          <div className="py-4 mb-4 text-center text-red-600 text-sm">
            Failed to load courses: {error}
            {error.includes('Backend injoignable') && (
              <div className="mt-2 text-amber-600">
                Assurez-vous d'avoir exécuté: <code className="bg-amber-100 px-2 py-0.5 rounded">php artisan serve</code> dans <span className="font-mono">/backend</span>.
              </div>
            )}
            <div className="mt-3 text-slate-600">
              Please refresh the page or check the backend connection.
            </div>
          </div>
        )}

        {!isLoading && !error && displayedCourses.length === 0 && (
          <div className="text-center py-8">
            <p className="text-slate-500">
              {searchQuery ? `No courses found for "${searchQuery}".` : 'No courses found.'}
            </p>
            {!searchQuery && (
              <a 
                href="#/admin/courses/new" 
                onClick={(e) => handleNav(e, '#/admin/courses/new')} 
                className="mt-4 inline-block px-5 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
              >
                Add Your First Course
              </a>
            )}
          </div>
        )}

        {displayedCourses.length > 0 && (
          <>
            {/* Desktop Table */}
            <div className="overflow-x-auto hidden md:block">
              <table className="w-full text-sm text-left text-slate-600">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                  <tr>
                    <th scope="col" className="px-6 py-3">Title</th>
                    <th scope="col" className="px-6 py-3">Type</th>
                    <th scope="col" className="px-6 py-3">Instructors</th>
                    <th scope="col" className="px-6 py-3">Duration</th>
                    <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {displayedCourses.map(course => {
                    const instructorsSet = new Set(course.groups.map(g => g.instructor?.firstName + ' ' + g.instructor?.lastName).filter(Boolean));
                    const instructorNames = Array.from(instructorsSet).join(', ');
                    return (
                      <tr key={course.id} className="bg-white border-b hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">{course.title}</td>
                        <td className="px-6 py-4 capitalize">{course.type}</td>
                        <td className="px-6 py-4 text-xs">{instructorNames || '—'}</td>
                        <td className="px-6 py-4">{course.duration_months} Months</td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex gap-4 justify-end">
                            <a 
                              href={`#/admin/courses/edit/${course.id}`}
                              onClick={(e) => handleNav(e, `#/admin/courses/edit/${course.id}`)}
                              className="font-medium text-blue-600 hover:underline"
                            >
                              Edit
                            </a>
                            <a
                              href={`#/admin/courses/details/${course.id}`}
                              onClick={(e) => handleNav(e, `#/admin/courses/details/${course.id}`)}
                              className="font-medium text-sky-600 hover:underline"
                            >
                              Details
                            </a>
                            <button
                              onClick={() => handleDelete(course.id)}
                              className="font-medium text-red-600 hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>g

            {/* Mobile Cards */}
            <div className="md:hidden space-y-4">
              {displayedCourses.map(course => {
                const instructorsSet = new Set(course.groups.map(g => g.instructor?.firstName + ' ' + g.instructor?.lastName).filter(Boolean));
                const instructorNames = Array.from(instructorsSet).join(', ');
                return (
                  <div key={course.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <h3 className="font-bold text-slate-800">{course.title}</h3>
                    <div className="text-sm space-y-1 mt-2 mb-4">
                      <p><strong className="font-semibold text-slate-500">Type:</strong> <span className="capitalize">{course.type}</span></p>
                      <p><strong className="font-semibold text-slate-500">Duration:</strong> {course.duration_months} Months</p>
                      <p><strong className="font-semibold text-slate-500">Instructors:</strong> <span className="text-xs">{instructorNames || '—'}</span></p>
                    </div>
                      <div className="flex gap-2 justify-end pt-2 border-t border-slate-200">
                      <a
                        href={`#/admin/courses/edit/${course.id}`}
                        onClick={(e) => handleNav(e, `#/admin/courses/edit/${course.id}`)}
                        className="px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full"
                      >Edit</a>
                      <a
                        href={`#/admin/courses/details/${course.id}`}
                        onClick={(e) => handleNav(e, `#/admin/courses/details/${course.id}`)}
                        className="px-3 py-1 text-xs font-semibold text-sky-600 bg-sky-100 rounded-full"
                      >Details</a>
                      <button
                        onClick={() => handleDelete(course.id)}
                        className="px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full"
                      >Delete</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      {confirmDeleteId !== null && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full">
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Confirm deletion</h3>
            <p className="text-sm text-slate-600 mb-6">This action is irreversible. Do you really want to delete this course?</p>
            <div className="flex justify-end gap-3">
              <button onClick={cancelDelete} className="px-4 py-2 text-sm font-medium rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700">Cancel</button>
              <button onClick={confirmDelete} className="px-4 py-2 text-sm font-medium rounded-full bg-red-600 hover:bg-red-700 text-white">Delete</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminCoursesListPage;