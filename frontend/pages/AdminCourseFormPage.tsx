import React, { useEffect, useState } from 'react';
import { getCourseImageUrl, API_BASE_URL } from '../services/baseApi';
import AdminLayout from '../components/admin/AdminLayout';
import InputField from '../components/InputField';
import BackArrowIcon from '../components/icons/BackArrowIcon';
import TrashIcon from '../components/icons/TrashIcon';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch } from '../store';
import {
    selectCourses,
    createCourseAsync,
    updateCourseAsync,
    selectSelectedCourse,
    clearSelectedCourse,
    selectCoursesError,
    CreateCourseData,
    UpdateCourseData
} from '../store/slices/coursesSlice';
import {
    selectInstructors,
    selectUserLoading
} from '../store/slices/userSlice';

interface FormGroup { day: string; time: string; price: number; instructorId: number | null; meetingLink?: string; status: 'active' | 'inactive' | 'full'; }
interface FormCourse {
    id?: number;
    title: string;
    type: 'in-person' | 'online';
    shortDescription: string;
    description: string;
    imageUrl?: string; // preview or existing relative path
    imageFile?: File | null; // raw file selected
    durationMonths: number;
    sessionsPerMonth: number;
    groups: FormGroup[];
}

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const AdminCourseFormPage: React.FC = () => {
        const dispatch = useDispatch<AppDispatch>();
        const courses = useSelector(selectCourses); // Utiliser les cours déjà chargés
        const selectedCourse = useSelector(selectSelectedCourse);
        const loadError = useSelector(selectCoursesError);
        const instructors = useSelector(selectInstructors);
        const isLoadingUsers = useSelector(selectUserLoading);
        const [isEditing, setIsEditing] = useState(false);
        const [course, setCourse] = useState<FormCourse>({
            title: '',
            type: 'in-person',
            shortDescription: '',
            description: '',
            imageUrl: '',
            groups: [{ day: '', time: '', price: 0, instructorId: null, meetingLink: '', status: 'active' }],
            durationMonths: 1,
            sessionsPerMonth: 4,
        });
    const [openDayPicker, setOpenDayPicker] = useState<number | null>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            if (!target.closest('.day-picker-dropdown')) {
                setOpenDayPicker(null);
            }
        };
        
        if (openDayPicker !== null) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [openDayPicker]);
    
        useEffect(() => {
            // Utiliser les instructeurs déjà présents dans Redux (pas de fetch)
            
            const hash = window.location.hash;
            if (hash.includes('/edit/')) {
                const rawId = hash.split('/edit/').pop();
                const id = rawId ? parseInt(rawId, 10) : NaN;
                if (!isNaN(id)) {
                    setIsEditing(true);
                    // Utiliser les données déjà présentes dans Redux au lieu d'un fetch
                    const courseToEdit = courses.find(course => course.id === id);
                    if (courseToEdit) {
                        // Mapper directement les données Redux vers le state local
                        setCourse({
                            id: courseToEdit.id,
                            title: courseToEdit.title,
                            type: courseToEdit.type || 'in-person',
                            shortDescription: courseToEdit.short_description || '',
                            description: courseToEdit.description || '',
                            imageUrl: courseToEdit.image_url || '',
                            durationMonths: courseToEdit.duration_months || 1,
                            sessionsPerMonth: courseToEdit.sessions_per_month || 4,
                            groups: (courseToEdit.groups || []).map(g => ({
                                day: g.day || '',
                                time: g.time || '',
                                price: Number(g.price) || 0,
                                instructorId: g.instructor ? g.instructor.id : (g.instructor_id || null),
                                meetingLink: g.meeting_link || '',
                                status: (g as any).status || 'active'
                            })) || [{ day: '', time: '', price: 0, instructorId: null, meetingLink: '', status: 'active' }]
                        });
                    }
                }
            }
            return () => { dispatch(clearSelectedCourse()); };
        }, [dispatch, courses]); // Ajouter courses comme dépendance

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            const { name, value } = e.target;
            setCourse(prev => ({ ...prev, [name]: ['durationMonths','sessionsPerMonth','price'].includes(name) ? Number(value) : value }));
        };

        const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            if (e.target.files?.[0]) {
                const file = e.target.files[0];
                const preview = URL.createObjectURL(file);
                setCourse(prev => ({ ...prev, imageFile: file, imageUrl: preview }));
            }
        };

        const handleGroupChange = (index: number, field: keyof FormGroup, value: any) => {
            setCourse(prev => {
                const groups = [...prev.groups];
                const g = { ...groups[index] };
                (g as any)[field] = field === 'price' ? Number(value) : value;
                groups[index] = g;
                return { ...prev, groups };
            });
        };
    
        const handleDaySelection = (groupIndex: number, day: string) => {
            console.log('Day selection clicked:', day, 'for group', groupIndex);
            
            setCourse(prev => {
                const newCourse = { ...prev };
                const newGroups = [...newCourse.groups];
                const currentGroup = { ...newGroups[groupIndex] };
                
                // Parse current days
                const currentDaysStr = currentGroup.day || '';
                const currentDaysArr = currentDaysStr ? currentDaysStr.split(', ').filter(Boolean) : [];
                console.log('Current days array:', currentDaysArr);
                
                // Toggle day
                const dayIndex = currentDaysArr.indexOf(day);
                if (dayIndex >= 0) {
                    // Remove day
                    currentDaysArr.splice(dayIndex, 1);
                    console.log('Removed day:', day);
                } else {
                    // Add day
                    currentDaysArr.push(day);
                    console.log('Added day:', day);
                }
                
                // Sort days according to daysOfWeek order
                const sortedDays = daysOfWeek.filter(d => currentDaysArr.includes(d));
                const newDayString = sortedDays.join(', ');
                
                currentGroup.day = newDayString;
                newGroups[groupIndex] = currentGroup;
                newCourse.groups = newGroups;
                
                console.log('New day string:', newDayString);
                console.log('Updated course:', newCourse);
                
                return newCourse;
            });
        };

        const parseRange = (range: string): { start: string; end: string } => {
  const cleaned = (range || '').replace(/\s*(AM|PM)\s*/ig, '').trim();
  if (!cleaned) return { start: '', end: '' };

  const parts = cleaned.split('-').map(p => p.trim());
  if (parts.length === 2) {
    const [start, end] = parts;
    return { start: start || '', end: end || '' };
  }

  // S’il n’y a qu’une seule partie, on la considère comme "start"
  if (parts.length === 1 && parts[0]) {
    return { start: parts[0], end: '' };
  }

  return { start: '', end: '' };
};

        const handleTimeChange = (index: number, which: 'start' | 'end', value: string) => {
  setCourse(prev => {
    const newCourse = { ...prev };
    const newGroups = [...newCourse.groups];
    const currentGroup = { ...newGroups[index] };

    const { start, end } = parseRange(currentGroup.time || '');
    const newStart = which === 'start' ? value : start;
    const newEnd   = which === 'end'   ? value : end;

    // Toujours garder le séparateur, même si l’un des deux est vide
    currentGroup.time = `${newStart || ''} - ${newEnd || ''}`.trim();
    newGroups[index] = currentGroup;
    newCourse.groups = newGroups;

    return newCourse;
  });
};


        const addGroup = () => {
            setCourse(prev => ({ ...prev, groups: [...prev.groups, { day: '', time: '', price: 0, instructorId: null, meetingLink: '', status: 'active' }] }));
        };

        const removeGroup = (index: number) => {
            setCourse(prev => ({ ...prev, groups: prev.groups.filter((_, i) => i !== index) }));
        };

        const buildPayload = (): CreateCourseData | UpdateCourseData => {
            return {
                title: course.title,
                type: course.type,
                short_description: course.shortDescription,
                description: course.description,
                image_url: course.imageFile ? undefined : (course.imageUrl || undefined),
                duration_months: course.durationMonths,
                sessions_per_month: course.sessionsPerMonth,
                groups: course.groups.map(g => ({
                    day: g.day,
                    time: g.time,
                    price: g.price,
                    instructor_id: g.instructorId as number,
                    meeting_link: g.meetingLink || undefined,
                    status: g.status,
                })),
            };
        };

        const buildFormData = (isUpdate: boolean): FormData => {
            const fd = new FormData();
            fd.append('title', course.title);
            fd.append('description', course.description);
            fd.append('short_description', course.shortDescription);
            fd.append('type', course.type);
            fd.append('duration_months', String(course.durationMonths));
            fd.append('sessions_per_month', String(course.sessionsPerMonth));
            // Keep existing path if editing and no new file selected
            if (course.imageFile) {
                fd.append('image', course.imageFile);
            } else if (course.imageUrl && !course.imageUrl.startsWith('blob:')) {
                fd.append('image_url', course.imageUrl); // relative path already stored
            }
            fd.append('groups', JSON.stringify(course.groups.map(g => ({
                day: g.day,
                time: g.time,
                price: g.price,
                instructor_id: g.instructorId,
                meeting_link: g.meetingLink || undefined,
                status: g.status,
            }))));
            return fd;
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            // If an image file is present we will bypass JSON thunk for now and perform a manual fetch (multipart)
            if (course.imageFile) {
                const fd = buildFormData(!!course.id);
                const token = localStorage.getItem('auth_token');
                const method = isEditing && course.id ? 'POST' : 'POST';
                const url = isEditing && course.id ? `/courses/${course.id}` : '/courses';
                const fullUrl = `${API_BASE_URL}${url}`;
                const actualMethod = isEditing && course.id ? 'POST' : 'POST';
                // For update via PUT with files, some backends accept POST with _method=PUT
                if (isEditing && course.id) {
                    fd.append('_method', 'PUT');
                }
                fetch(fullUrl, {
                    method: actualMethod,
                    headers: {
                        'Accept': 'application/json',
                        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
                    },
                    body: fd,
                }).then(r => r.json()).then(json => {
                    if (json.success) {
                        window.location.hash = '#/admin/courses';
                    } else {
                        console.error('Course save failed', json);
                        alert(json.message || 'Failed to save course');
                    }
                }).catch(err => {
                    console.error('Upload error', err);
                    alert('Erreur upload image');
                });
                return;
            }

            // Fallback to existing JSON thunks when no new image file
            const payload = buildPayload();
            if (isEditing && course.id) {
                dispatch(updateCourseAsync({ id: course.id, courseData: payload as UpdateCourseData })).then((res: any) => {
                    if (!res.error) window.location.hash = '#/admin/courses';
                });
            } else {
                dispatch(createCourseAsync(payload as CreateCourseData)).then((res: any) => {
                    if (!res.error) window.location.hash = '#/admin/courses';
                });
            }
        };

    const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
        e.preventDefault();
        window.location.hash = path;
    };

    return (
        <AdminLayout>
             <a 
                href="#/admin/courses" 
                onClick={(e) => handleNav(e, '#/admin/courses')} 
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 mb-4 transition-colors"
              >
                <BackArrowIcon className="w-5 h-5" />
                Back to All Courses
            </a>
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                    {isEditing ? 'Edit Course' : 'Add New Course'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {loadError && <div className="md:col-span-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded">{String(loadError)}</div>}
                        <InputField id="title" label="Course Title" type="text" value={course.title} onChange={handleChange} required />
                        <div>
                            <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">Course Type</label>
                            <select id="type" name="type" value={course.type} onChange={handleChange} className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm">
                                <option value="in-person">In-Person</option>
                                <option value="online">Online</option>
                            </select>
                        </div>
                    </div>
                     <InputField id="shortDescription" label="Short Description" type="text" value={course.shortDescription} onChange={handleChange} required />
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Full Description</label>
                        <textarea id="description" name="description" value={course.description || ''} onChange={handleChange} rows={4} className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm" required></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <InputField id="durationMonths" label="Duration (Months)" type="number" value={String(course.durationMonths)} onChange={handleChange} required />
                        <InputField id="sessionsPerMonth" label="Sessions per Month" type="number" value={String(course.sessionsPerMonth)} onChange={handleChange} required />
                    </div>

                     <div>
                        <label htmlFor="courseImage" className="block text-sm font-medium text-slate-700 mb-1">Course Image</label>
                         <div className="flex items-center gap-4">
                                                        {course.imageUrl && (
                                                                <img
                                                                    src={course.imageUrl.startsWith('blob:') ? course.imageUrl : getCourseImageUrl(course.imageUrl)}
                                                                    alt="preview"
                                                                    className="w-20 h-20 object-cover rounded-md"
                                                                />
                                                        )}
                             <input id="courseImage" type="file" onChange={handleFileChange} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-pistachio-light file:text-pistachio-dark hover:file:bg-lime-200" />
                        </div>
                    </div>

                     <div>
                        <h3 className="text-lg font-medium text-slate-800 mb-2 border-b pb-2">Class Groups</h3>
                        <div className="space-y-4 pt-2">
                                                        {course.groups.map((group, index) => {
                                                            // Parse time values once per group per render
                                                            const { start: startTime, end: endTime } = parseRange(group.time || '');
                                                            
                                                            return (
                                // eslint-disable-next-line react/no-array-index-key
                                <div key={index} className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end p-3 bg-slate-50 rounded-lg">
                                    <div className="sm:col-span-2">
                                                                                <label htmlFor={`daypicker-${index}`} className="block text-sm font-medium text-slate-700 mb-1">Day(s)</label>
                                                                                <div className="relative day-picker-dropdown">
                                                                                    <button
                                                                                        id={`daypicker-${index}`}
                                                                                        type="button"
                                                                                        onClick={() => setOpenDayPicker(openDayPicker === index ? null : index)}
                                                                                        className="block text-left w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm"
                                                                                    >
                                                                                        {group.day ? (
                                                                                            <span className="text-slate-900">{group.day}</span>
                                                                                        ) : (
                                                                                            <span className="text-slate-400">Select days...</span>
                                                                                        )}
                                                                                    </button>
                                                                                    {openDayPicker === index && (
                                                                                        <div className="absolute z-10 mt-1 w-full bg-white border border-slate-300 rounded-md shadow-lg p-2 grid grid-cols-2 gap-2">
                                                                                            {daysOfWeek.map(day => {
                                                                                                const selectedDaysArr = group.day ? group.day.split(', ').filter(Boolean) : [];
                                                                                                const active = selectedDaysArr.includes(day);
                                                                                                return (
                                                                                                    <button
                                                                                                        key={day}
                                                                                                        type="button"
                                                                                                        onClick={(e) => {
                                                                                                            e.preventDefault();
                                                                                                            e.stopPropagation();
                                                                                                            handleDaySelection(index, day);
                                                                                                        }}
                                                                                                        className={`px-2 py-1 text-sm rounded-md transition-colors ${active ? 'bg-pistachio-dark text-white' : 'hover:bg-slate-100'}`}
                                                                                                    >
                                                                                                        {day}
                                                                                                    </button>
                                                                                                );
                                                                                            })}
                                                                                        </div>
                                                                                    )}
                                                                                </div>
                                    </div>
                                                                                                            <div className="sm:col-span-2">
                                                                                                                <label htmlFor={`start-${index}`} className="block text-sm font-medium text-slate-700 mb-1">Start Time</label>
                                                                            <input
                                                                                                                    id={`start-${index}`}
                                                                                type="time"
                                                                                step={900}
                                                                                value={startTime}
                                                                                onChange={(e) => handleTimeChange(index,'start', e.target.value)}
                                                                                className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm"
                                                                            />
                                                                        </div>
                                                                                                            <div className="sm:col-span-2">
                                                                                                                <label htmlFor={`end-${index}`} className="block text-sm font-medium text-slate-700 mb-1">End Time</label>
                                                                            <input
                                                                                                                    id={`end-${index}`}
                                                                                type="time"
                                                                                step={900}
                                                                                value={endTime}
                                                                                onChange={(e) => handleTimeChange(index,'end', e.target.value)}
                                                                                className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm"
                                                                            />
                                                                        </div>
                                    {course.type === 'online' && (
                                        <div className="sm:col-span-2"><InputField id={`link-${index}`} label="Meeting Link" type="url" value={group.meetingLink || ''} onChange={(e) => handleGroupChange(index, 'meetingLink', e.target.value)} /></div>
                                    )}
                                    <div className={course.type === 'online' ? 'sm:col-span-3' : 'sm:col-span-5'}>
                                        <label htmlFor={`instructor-${index}`} className="block text-sm font-medium text-slate-700 mb-1">Instructor</label>
                                        <select
                                            id={`instructor-${index}`}
                                            name="instructorId"
                                            value={group.instructorId ?? ''}
                                            onChange={(e) => handleGroupChange(index, 'instructorId', e.target.value ? Number(e.target.value) : null)}
                                            className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm"
                                            required
                                        >
                                            <option value="" disabled>
                                                {isLoadingUsers ? 'Loading instructors...' : 'Select instructor...'}
                                            </option>
                                            {instructors.map(instructor => (
                                                <option key={instructor.id} value={instructor.id}>
                                                    {instructor.firstName} {instructor.lastName}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="sm:col-span-1"><InputField id={`price-${index}`} label="Price" type="number" value={String(group.price)} onChange={(e) => handleGroupChange(index, 'price', e.target.value)} /></div>
                                    <div className="sm:col-span-1">
                                        <label htmlFor={`status-${index}`} className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                                        <select
                                            id={`status-${index}`}
                                            value={group.status}
                                            onChange={(e) => handleGroupChange(index, 'status', e.target.value)}
                                            className="block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-pistachio-dark focus:border-pistachio-dark sm:text-sm"
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                            <option value="full">Full</option>
                                        </select>
                                    </div>
                                    <button type="button" onClick={() => removeGroup(index)} className="p-2 text-red-500 hover:bg-red-100 rounded-full h-10 w-10 flex items-center justify-center"><TrashIcon className="w-5 h-5" /></button>
                                </div>
                            );
                        })}
                        </div>
                        <button type="button" onClick={addGroup} className="mt-4 px-4 py-2 text-sm font-semibold text-pistachio-dark border border-pistachio-dark rounded-full hover:bg-pistachio-light">
                            + Add Group
                        </button>
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <a href="#/admin/courses" onClick={(e) => handleNav(e, '#/admin/courses')} className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 rounded-full hover:bg-slate-200">
                             Cancel
                         </a>
                         <button type="submit" className="px-5 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900">
                            {isEditing ? 'Save Changes' : 'Create Course'}
                         </button>
                     </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default AdminCourseFormPage;