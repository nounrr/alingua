import React, { useMemo, useState } from 'react';
import AdminLayout from '../components/admin/AdminLayout';
import { useReduxDataReadOnly } from '../hooks/useReduxData';
import { useAppDispatch } from '../store';
import { createBulkEnrollments } from '../store/enrollmentsSlice';

const AdminRevisionDetailsPage: React.FC = () => {
  const { revisionsState, enrollmentsState, usersState } = useReduxDataReadOnly();
  const dispatch = useAppDispatch();
  const [openGroups, setOpenGroups] = useState<Set<string>>(new Set());
  const [addingStudents, setAddingStudents] = useState<Set<string>>(new Set());
  const [selectedStudents, setSelectedStudents] = useState<{ [groupId: string]: number[] }>({});
  const [searchTerms, setSearchTerms] = useState<{ [groupId: string]: string }>({});
  const [loadingGroups, setLoadingGroups] = useState<Set<string>>(new Set());

  // Get revision id from hash: expected format #/admin/revisions/details/:id
  const hash = window.location.hash || '';
  const parts = hash.split('/');
  const idPart = parts[parts.length - 1];
  const revisionId = Number(idPart);

  const revision = useMemo(() => revisionsState.find((r: any) => r.id === revisionId), [revisionsState, revisionId]);

  // Group enrollments by group_id (here it is the modality id)
  const enrollmentsByGroupId = useMemo(() => {
    const map = new Map<number, any[]>();
    enrollmentsState
      .filter((en: any) => en.revision_id === revisionId && en.group_id != null)
      .forEach((en: any) => {
        const gid = Number(en.group_id);
        if (!map.has(gid)) map.set(gid, []);
        map.get(gid)!.push(en);
      });
    return map;
  }, [enrollmentsState, revisionId]);

  const usersById = useMemo(() => {
    const m = new Map<number, any>();
    usersState.forEach((u: any) => m.set(u.id, u));
    return m;
  }, [usersState]);

  // Get all students not yet enrolled in this revision
  const availableStudents = useMemo(() => {
    const enrolledUserIds = new Set(
      enrollmentsState
        .filter((en: any) => en.revision_id === revisionId)
        .map((en: any) => en.user_id)
    );
    return usersState.filter((u: any) => u.role === 'student' && !enrolledUserIds.has(u.id));
  }, [usersState, enrollmentsState, revisionId]);

  const toggleGroup = (groupId: string) => {
    const newOpenGroups = new Set(openGroups);
    if (newOpenGroups.has(groupId)) {
      newOpenGroups.delete(groupId);
    } else {
      newOpenGroups.add(groupId);
    }
    setOpenGroups(newOpenGroups);
  };

  const toggleAddStudents = (groupId: string) => {
    const newAddingStudents = new Set(addingStudents);
    if (newAddingStudents.has(groupId)) {
      newAddingStudents.delete(groupId);
      setSelectedStudents(prev => ({ ...prev, [groupId]: [] }));
      setSearchTerms(prev => ({ ...prev, [groupId]: '' }));
    } else {
      newAddingStudents.add(groupId);
    }
    setAddingStudents(newAddingStudents);
  };

  const handleStudentSelection = (groupId: string, studentId: number) => {
    setSelectedStudents(prev => {
      const currentSelection = prev[groupId] || [];
      const isSelected = currentSelection.includes(studentId);
      
      if (isSelected) {
        return {
          ...prev,
          [groupId]: currentSelection.filter(id => id !== studentId)
        };
      } else {
        return {
          ...prev,
          [groupId]: [...currentSelection, studentId]
        };
      }
    });
  };

  const addSelectedStudents = async (groupId: string) => {
    const studentsToAdd = selectedStudents[groupId] || [];
    if (studentsToAdd.length === 0) return;

    // Set loading state
    setLoadingGroups(prev => new Set(prev).add(groupId));

    try {
      // Extract modalityIndex and optionIndex from the optionId format: "modalityIndex-optionIndex"
      const parts = groupId.split('-');
      const modalityIndex = Number(parts[0]);
      const optionIndex = Number(parts[1]);
      
      // Validate the extracted values
      if (isNaN(modalityIndex) || isNaN(optionIndex)) {
        throw new Error(`Invalid groupId format: ${groupId}`);
      }
      
      // Create the same unique group_id as used in the display
      const uniqueGroupId = modalityIndex * 1000 + optionIndex + 1;
      
      // Create enrollment data for each selected student
      const enrollmentsData = studentsToAdd.map(studentId => ({
        user_id: studentId,
        revision_id: revisionId,
        group_id: uniqueGroupId,
        status: 'pending_payment' as const
      }));

      // Validate that uniqueGroupId is a valid number
      if (!uniqueGroupId || isNaN(uniqueGroupId) || uniqueGroupId <= 0) {
        throw new Error(`Invalid uniqueGroupId calculated: ${uniqueGroupId}`);
      }

      console.log('Creating enrollments with data:', {
        groupId,
        modalityIndex,
        optionIndex,
        uniqueGroupId,
        enrollmentsData,
        validation: {
          isValidGroupId: uniqueGroupId > 0,
          groupIdType: typeof uniqueGroupId
        }
      });

      // Send bulk enrollment request via Redux
      const result = await dispatch(createBulkEnrollments(enrollmentsData));
      
      // Check if the action was fulfilled
      if (createBulkEnrollments.fulfilled.match(result)) {
        // Reset selection and close add mode
        setSelectedStudents(prev => ({ ...prev, [groupId]: [] }));
        setSearchTerms(prev => ({ ...prev, [groupId]: '' }));
        toggleAddStudents(groupId);
        
        // No need to reload - Redux state is already updated!
      } else {
        // Handle error
        throw new Error('Failed to create enrollments');
      }
      
    } catch (error) {
      console.error('Error adding students:', error);
      alert(`Erreur lors de l'ajout des étudiants: ${error instanceof Error ? error.message : 'Erreur inconnue'}`);
    } finally {
      // Remove loading state
      setLoadingGroups(prev => {
        const newSet = new Set(prev);
        newSet.delete(groupId);
        return newSet;
      });
    }
  };

  const handleSearchChange = (groupId: string, searchTerm: string) => {
    setSearchTerms(prev => ({ ...prev, [groupId]: searchTerm }));
  };

  const getFilteredStudents = (groupId: string) => {
    const searchTerm = searchTerms[groupId] || '';
    if (!searchTerm.trim()) {
      return availableStudents;
    }
    
    const lowercaseSearch = searchTerm.toLowerCase();
    return availableStudents.filter((student: any) => {
      const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
      const email = student.email.toLowerCase();
      return fullName.includes(lowercaseSearch) || email.includes(lowercaseSearch);
    });
  };

  if (!revision) {
    return (
      <AdminLayout>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold">Revision not found</h2>
          <p className="text-sm text-slate-500">The requested revision could not be located in the current data set.</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{revision.title}</h2>
          <button 
            onClick={() => { window.location.hash = '#/admin/revisions'; }} 
            className="text-sm text-slate-600 underline hover:text-slate-800 cursor-pointer"
          >
            Back to revisions
          </button>
        </div>

        <div className="space-y-6">
          {revision.modalities?.map((group: any, modalityIndex: number) => (
            <div key={group.type} className="modality-accordion border border-slate-200 rounded-lg overflow-hidden">
              <div 
                className="modality-header p-4 bg-slate-50 cursor-pointer hover:bg-slate-100 flex justify-between items-center"
                onClick={() => toggleGroup(group.type)}
              >
                <div className="flex items-center">
                  <span className="accordion-icon text-slate-600 mr-2">
                    {openGroups.has(group.type) ? '▼' : '▶'}
                  </span>
                  <h3 className="font-semibold text-slate-800">{group.type}</h3>
                </div>
                <span className="group-count text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
                  {group.options.reduce((total: number, opt: any, optIndex: number) => {
                    const uniqueGroupId = modalityIndex * 1000 + optIndex + 1;
                    const matchedEnrollments = enrollmentsByGroupId.get(uniqueGroupId) || [];
                    return total + matchedEnrollments.length;
                  }, 0)} students
                </span>
              </div>
              
              {openGroups.has(group.type) && (
                <div className="modality-content p-4 bg-white border-t border-slate-200">
                  <div className="space-y-4">
                    {group.options.map((opt: any, optIndex: number) => {
                      // Use the modalityIndex from the parent scope, not recalculated
                      const uniqueGroupId = modalityIndex * 1000 + optIndex + 1;
                      
                      const matchedEnrollments = enrollmentsByGroupId.get(uniqueGroupId) || [];
                      const optionId = `${modalityIndex}-${optIndex}`; // Use modalityIndex instead of group.type
                      const isAddingStudents = addingStudents.has(optionId);
                      const selectedStudentsForGroup = selectedStudents[optionId] || [];
                      
                      return (
                        <div key={optIndex} className="option-card p-4 bg-slate-50 rounded-lg border border-slate-200">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-medium text-slate-800">{opt.type} — {opt.day} {opt.time}</p>
                              <p className="text-sm text-slate-500">Instructor: {opt.instructorName || 'N/A'}</p>
                            </div>
                            <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded">
                              {matchedEnrollments.length} enrolled
                            </span>
                          </div>

                          <div className="option-actions mb-4 flex gap-2">
                            <button 
                              className={`px-3 py-1 rounded text-sm transition-colors ${
                                isAddingStudents 
                                  ? 'bg-red-100 text-red-700 hover:bg-red-200' 
                                  : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                              }`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleAddStudents(optionId);
                              }}
                            >
                              {isAddingStudents ? 'Cancel' : 'Add Students'}
                            </button>
                            
                            {isAddingStudents && selectedStudentsForGroup.length > 0 && (
                              <button 
                                className={`px-3 py-1 bg-green-100 text-green-700 hover:bg-green-200 rounded text-sm transition-colors flex items-center gap-1 ${
                                  loadingGroups.has(optionId) ? 'opacity-50 cursor-not-allowed' : ''
                                }`}
                                onClick={() => addSelectedStudents(optionId)}
                                disabled={loadingGroups.has(optionId)}
                              >
                                {loadingGroups.has(optionId) && (
                                  <div className="w-3 h-3 border border-green-600 border-t-transparent rounded-full animate-spin"></div>
                                )}
                                Add {selectedStudentsForGroup.length} Student{selectedStudentsForGroup.length > 1 ? 's' : ''}
                              </button>
                            )}
                          </div>

                          {isAddingStudents && (
                            <div className="add-students-section mb-4 p-3 bg-blue-50 rounded-lg">
                              <h4 className="text-sm font-semibold text-slate-700 mb-2">Select Students to Add:</h4>
                              
                              {availableStudents.length === 0 ? (
                                <p className="text-sm text-slate-500">No available students to add.</p>
                              ) : (
                                <>
                                  <div className="search-box mb-3">
                                    <input
                                      type="text"
                                      placeholder="Rechercher un étudiant..."
                                      value={searchTerms[optionId] || ''}
                                      onChange={(e) => handleSearchChange(optionId, e.target.value)}
                                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                  </div>
                                  
                                  <div className="students-grid space-y-2 max-h-32 overflow-y-auto">
                                    {getFilteredStudents(optionId).map((student: any) => (
                                      <label key={student.id} className="flex items-center space-x-2 cursor-pointer hover:bg-blue-100 p-1 rounded">
                                        <input
                                          type="checkbox"
                                          checked={selectedStudentsForGroup.includes(student.id)}
                                          onChange={() => handleStudentSelection(optionId, student.id)}
                                          className="rounded"
                                        />
                                        <span className="text-sm">
                                          {student.firstName} {student.lastName} ({student.email})
                                        </span>
                                      </label>
                                    ))}
                                  </div>
                                  
                                  {getFilteredStudents(optionId).length === 0 && (searchTerms[optionId] || '').trim() && (
                                    <p className="text-sm text-slate-500 mt-2">Aucun étudiant trouvé pour "{searchTerms[optionId]}"</p>
                                  )}
                                </>
                              )}
                            </div>
                          )}

                          <div className="enrolled-students">
                            <h4 className="text-sm font-semibold text-slate-700 mb-2">Enrolled Students ({matchedEnrollments.length})</h4>
                            {matchedEnrollments.length === 0 ? (
                              <p className="text-sm text-slate-500">No students enrolled in this option.</p>
                            ) : (
                              <div className="students-list space-y-1">
                                {matchedEnrollments.map((en: any) => {
                                  const u = usersById.get(en.user_id);
                                  return (
                                    <div key={en.id} className="student-item flex justify-between items-center p-2 bg-white rounded text-sm">
                                      <span className="student-name">
                                        {u ? `${u.firstName} ${u.lastName}` : `User #${en.user_id}`}
                                      </span>
                                      <span className="student-email text-xs text-slate-500">
                                        {u ? u.email : 'Unknown'}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminRevisionDetailsPage;