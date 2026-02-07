import React, { useState } from 'react';
import { useAppDispatch } from '../store';
import { deleteUserAsync } from '../store/slices/userSlice';
import { showSuccess, showError } from '../store/slices/uiSlice';
import { getProfileImageUrl } from '../services/baseApi';
import AdminLayout from '../components/admin/AdminLayout';
import { useReduxDataReadOnly } from '../hooks/useReduxData';

const AdminStudentsListPage: React.FC = () => {
    const dispatch = useAppDispatch();
    // Utiliser le hook Redux read-only (pas de fetch automatique)
    const { usersState, isDataAvailable } = useReduxDataReadOnly();
    
    const [localSearchQuery, setLocalSearchQuery] = useState('');

    // Filtrer seulement les étudiants
    const students = usersState.filter(user => user.role === 'student');

    const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string, studentData?: any) => {
        e.preventDefault();
        if (studentData) {
            // Store student data for edit form to avoid refetch
            sessionStorage.setItem('editingStudent', JSON.stringify(studentData));
        }
        window.location.hash = path;
    };

    const handleDelete = async (userId: number, studentName: string) => {
        if (window.confirm(`Are you sure you want to delete ${studentName}? This will also delete all their enrollments and cannot be undone.`)) {
            try {
                await dispatch(deleteUserAsync(userId)).unwrap();
                dispatch(showSuccess({
                    title: 'Student Deleted',
                    message: `${studentName} has been successfully deleted.`
                }));
            } catch (error: any) {
                dispatch(showError({
                    title: 'Delete Failed',
                    message: error || 'Failed to delete student. Please try again.'
                }));
            }
        }
    };

    // Filtrer les étudiants en temps réel
    const filteredStudents = localSearchQuery 
        ? students.filter(student =>
            `${student.firstName} ${student.lastName}`.toLowerCase().includes(localSearchQuery.toLowerCase()) ||
            student.email.toLowerCase().includes(localSearchQuery.toLowerCase())
        )
        : students;

    return (
        <AdminLayout>
            <div className="bg-white p-4 md:p-8 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Students</h2>
                    <a 
                        href="#/admin/students/new" 
                        onClick={(e) => handleNav(e, '#/admin/students/new')} 
                        className="px-4 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
                    >
                        + Add Student
                    </a>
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
                            placeholder="Search students by name or email..."
                            value={localSearchQuery}
                            onChange={(e) => {
                                setLocalSearchQuery(e.target.value);
                            }}
                            className="w-full pl-12 pr-4 py-2 bg-white border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pistachio-dark focus:border-transparent transition-shadow"
                            aria-label="Search students"
                        />
                    </div>
                </div>

                {filteredStudents.length > 0 ? (
                    <div>
                        {/* Desktop Table */}
                        <div className="overflow-x-auto hidden md:block">
                            <table className="w-full text-sm text-left text-slate-600">
                                <thead className="text-xs text-slate-700 uppercase bg-slate-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Name</th>
                                        <th scope="col" className="px-6 py-3">Email</th>
                                        <th scope="col" className="px-6 py-3">City</th>
                                        <th scope="col" className="px-6 py-3">Phone</th>
                                        <th scope="col" className="px-6 py-3"><span className="sr-only">Actions</span></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredStudents.map(student => (
                                        <tr key={student.email} className="bg-white border-b hover:bg-slate-50">
                                            <td className="px-6 py-4 font-medium text-slate-900">
                                                <div className="flex items-center gap-3">
                                                    <img src={getProfileImageUrl(student.profilePicture)} alt={`${student.firstName} ${student.lastName}`} className="w-8 h-8 rounded-full object-cover" />
                                                    <span>{student.firstName} {student.lastName}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">{student.email}</td>
                                            <td className="px-6 py-4">{student.city}</td>
                                            <td className="px-6 py-4">{student.phone}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex gap-4 justify-end">
                                                     <a 
                                                        href={`#/admin/student/${student.email}`}
                                                        onClick={(e) => handleNav(e, `#/admin/student/${student.email}`)}
                                                        className="font-medium text-pistachio-dark hover:underline"
                                                    >
                                                        View
                                                    </a>
                                                    <a 
                                                        href={`#/admin/students/edit/${student.email}`}
                                                        onClick={(e) => handleNav(e, `#/admin/students/edit/${student.email}`, student)}
                                                        className="font-medium text-blue-600 hover:underline"
                                                    >
                                                        Edit
                                                    </a>
                                                    <button onClick={() => handleDelete(student.id, `${student.firstName} ${student.lastName}`)} className="font-medium text-red-600 hover:underline">Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        {/* Mobile Cards */}
                        <div className="md:hidden space-y-4">
                            {filteredStudents.map(student => (
                                <div key={student.email} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                                    <div className="flex items-center gap-4 mb-4">
                                        <img src={getProfileImageUrl(student.profilePicture)} alt={`${student.firstName} ${student.lastName}`} className="w-12 h-12 rounded-full object-cover" />
                                        <div>
                                            <h3 className="font-bold text-slate-800">{student.firstName} {student.lastName}</h3>
                                            <p className="text-sm text-slate-500">{student.email}</p>
                                        </div>
                                    </div>
                                    <div className="text-sm space-y-1 mb-4">
                                        <p><strong>City:</strong> {student.city}</p>
                                        <p><strong>Phone:</strong> {student.phone}</p>
                                    </div>
                                    <div className="flex gap-2 justify-end pt-2 border-t border-slate-200">
                                        <a href={`#/admin/student/${student.email}`} onClick={(e) => handleNav(e, `#/admin/student/${student.email}`)} className="px-3 py-1 text-xs font-semibold text-pistachio-dark bg-pistachio-light rounded-full">View</a>
                                        <a href={`#/admin/students/edit/${student.email}`} onClick={(e) => handleNav(e, `#/admin/students/edit/${student.email}`, student)} className="px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full">Edit</a>
                                        <button onClick={() => handleDelete(student.id, `${student.firstName} ${student.lastName}`)} className="px-3 py-1 text-xs font-semibold text-red-600 bg-red-100 rounded-full">Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <p className="text-slate-500">
                            {localSearchQuery ? `No students found for "${localSearchQuery}".` : 'No students found.'}
                        </p>
                        {!localSearchQuery && (
                            <a 
                                href="#/admin/students/new" 
                                onClick={(e) => handleNav(e, '#/admin/students/new')} 
                                className="mt-4 inline-block px-5 py-2 text-sm font-semibold text-white bg-pistachio-dark rounded-full hover:bg-lime-900"
                            >
                                Add Your First Student
                            </a>
                        )}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AdminStudentsListPage;