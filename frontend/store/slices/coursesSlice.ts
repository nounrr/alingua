// Slice Redux pour la gestion des cours
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { courseService, Course, CreateCourseData, UpdateCourseData, CourseFilters, CourseStats } from '../../services/courseService';

// Types pour les cours (utilisant les types du service)
export type { Course, CreateCourseData, UpdateCourseData, CourseFilters, CourseStats };

export interface CoursesState {
  // Données des cours
  courses: Course[];
  
  // Cours de l'utilisateur actuel
  myCourses: Course[];
  
  // Détails du cours sélectionné
  selectedCourse: Course | null;
  
  // États de chargement
  isLoading: boolean;
  isCreating: boolean;
  isUpdating: boolean;
  isDeleting: boolean;
  
  // Erreurs
  error: string | null;
  
  // Filtres et recherche
  filters: CourseFilters;
  searchQuery: string;
  
  // Pagination
  currentPage: number;
  totalPages: number;
  coursesPerPage: number;
  
  // Statistiques
  stats: CourseStats | null;
}

// État initial
const initialState: CoursesState = {
  courses: [],
  myCourses: [],
  selectedCourse: null,
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
  filters: {},
  searchQuery: '',
  currentPage: 1,
  totalPages: 1,
  coursesPerPage: 12,
  stats: null,
};

// Actions asynchrones

// Récupérer tous les cours
export const fetchCoursesAsync = createAsyncThunk(
  'courses/fetchCourses',
  async (params: (CourseFilters & { isAdminRequest?: boolean }) | undefined, { rejectWithValue }) => {
    try {
      console.log('🚀 Fetching courses with params:', params);
      const { isAdminRequest, ...filters } = params || {};
      const courses = await courseService.getAllCourses(filters, isAdminRequest);
      console.log('✅ Courses fetched successfully:', courses);
      return courses;
    } catch (error: any) {
      console.error('❌ Error fetching courses:', error);
      // Provide friendly guidance for network unreachable scenarios
      const msg: string = error?.message || 'Failed to fetch courses';
      let friendly = msg;
      if (msg.startsWith('NETWORK_UNREACHABLE')) {
        friendly = 'Backend injoignable: lancez "php artisan serve" dans le dossier backend (port 8000) puis rechargez la page.';
      }
      return rejectWithValue(friendly);
    }
  }
);

// Récupérer un cours par ID
export const fetchCourseByIdAsync = createAsyncThunk(
  'courses/fetchCourseById',
  async (courseId: number, { rejectWithValue }) => {
    try {
      const course = await courseService.getCourseById(courseId);
      return course;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch course');
    }
  }
);

// Créer un nouveau cours
export const createCourseAsync = createAsyncThunk(
  'courses/createCourse',
  async (courseData: CreateCourseData, { rejectWithValue }) => {
    try {
      const newCourse = await courseService.createCourse(courseData);
      return newCourse;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create course');
    }
  }
);

// Mettre à jour un cours
export const updateCourseAsync = createAsyncThunk(
  'courses/updateCourse',
  async (params: { id: number; courseData: UpdateCourseData }, { rejectWithValue }) => {
    try {
      const updatedCourse = await courseService.updateCourse(params.id, params.courseData);
      return updatedCourse;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update course');
    }
  }
);

// Supprimer un cours
export const deleteCourseAsync = createAsyncThunk(
  'courses/deleteCourse',
  async (courseId: number, { rejectWithValue }) => {
    try {
      await courseService.deleteCourse(courseId);
      return courseId;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete course');
    }
  }
);

// Rechercher des cours
export const searchCoursesAsync = createAsyncThunk(
  'courses/searchCourses',
  async (query: string, { rejectWithValue }) => {
    try {
      const courses = await courseService.searchCourses(query);
      return courses;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to search courses');
    }
  }
);

// Récupérer les cours de l'utilisateur - supprimé car non implémenté dans courseService
// export const fetchMyCoursesAsync = createAsyncThunk(
//   'courses/fetchMyCourses',
//   async (_, { rejectWithValue }) => {
//     try {
//       const myCourses = await courseService.getMyCourses();
//       return myCourses;
//     } catch (error: any) {
//       return rejectWithValue(error.message || 'Failed to fetch my courses');
//     }
//   }
// );

// Récupérer les statistiques des cours
export const fetchCourseStatsAsync = createAsyncThunk(
  'courses/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      const stats = await courseService.getCourseStats();
      return stats;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch course stats');
    }
  }
);

// Mettre à jour le meeting_link d'un groupe de cours
export const updateCourseGroupMeetingLinkAsync = createAsyncThunk(
  'courses/updateCourseGroupMeetingLink',
  async (params: { groupId: number; meetingLink: string | null }, { rejectWithValue }) => {
    try {
      const group = await courseService.updateCourseGroupMeetingLink(params.groupId, params.meetingLink);
      return group;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update meeting link');
    }
  }
);

// Slice
const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {
    // Actions synchrones
    clearError: (state) => {
      state.error = null;
    },
    
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1; // Reset pagination when searching
    },
    
    setFilters: (state, action: PayloadAction<CourseFilters>) => {
      state.filters = action.payload;
      state.currentPage = 1; // Reset pagination when filtering
    },
    
    clearFilters: (state) => {
      state.filters = {};
      state.searchQuery = '';
      state.currentPage = 1;
    },
    
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    
    setCoursesPerPage: (state, action: PayloadAction<number>) => {
      state.coursesPerPage = action.payload;
      state.currentPage = 1; // Reset to first page
    },
    
    setSelectedCourse: (state, action: PayloadAction<Course | null>) => {
      state.selectedCourse = action.payload;
    },
    
    clearSelectedCourse: (state) => {
      state.selectedCourse = null;
    },
    
    // Action pour les données locales (si nécessaire)
    addCourseLocally: (state, action: PayloadAction<Course>) => {
      state.courses.push(action.payload);
    },
    
    updateCourseLocally: (state, action: PayloadAction<Course>) => {
      const index = state.courses.findIndex(course => course.id === action.payload.id);
      if (index !== -1) {
        state.courses[index] = action.payload;
      }
      
      // Mettre à jour aussi dans myCourses si nécessaire
      const myIndex = state.myCourses.findIndex(course => course.id === action.payload.id);
      if (myIndex !== -1) {
        state.myCourses[myIndex] = action.payload;
      }
    },
    
    removeCourseLocally: (state, action: PayloadAction<number>) => {
      state.courses = state.courses.filter(course => course.id !== action.payload);
      state.myCourses = state.myCourses.filter(course => course.id !== action.payload);
      
      // Clear selected course if it was deleted
      if (state.selectedCourse?.id === action.payload) {
        state.selectedCourse = null;
      }
    },
  },
  
  extraReducers: (builder) => {
    // Fetch courses
    builder
      .addCase(fetchCoursesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCoursesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.courses = action.payload;
        state.error = null;
      })
      .addCase(fetchCoursesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch course by ID
    builder
      .addCase(fetchCourseByIdAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCourseByIdAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedCourse = action.payload;
        state.error = null;
      })
      .addCase(fetchCourseByIdAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
        state.selectedCourse = null;
      });

    // Create course
    builder
      .addCase(createCourseAsync.pending, (state) => {
        state.isCreating = true;
        state.error = null;
      })
      .addCase(createCourseAsync.fulfilled, (state, action) => {
        state.isCreating = false;
        state.courses.push(action.payload);
        state.error = null;
      })
      .addCase(createCourseAsync.rejected, (state, action) => {
        state.isCreating = false;
        state.error = action.payload as string;
      });

    // Update course
    builder
      .addCase(updateCourseAsync.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateCourseAsync.fulfilled, (state, action) => {
        state.isUpdating = false;
        const index = state.courses.findIndex(course => course.id === action.payload.id);
        if (index !== -1) {
          state.courses[index] = action.payload;
        }
        
        // Update selected course if it's the same one
        if (state.selectedCourse?.id === action.payload.id) {
          state.selectedCourse = action.payload;
        }
        
        // Update in myCourses if present
        const myIndex = state.myCourses.findIndex(course => course.id === action.payload.id);
        if (myIndex !== -1) {
          state.myCourses[myIndex] = action.payload;
        }
        
        state.error = null;
      })
      .addCase(updateCourseAsync.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      });

    // Delete course
    builder
      .addCase(deleteCourseAsync.pending, (state) => {
        state.isDeleting = true;
        state.error = null;
      })
      .addCase(deleteCourseAsync.fulfilled, (state, action) => {
        state.isDeleting = false;
        const courseId = action.payload;
        state.courses = state.courses.filter(course => course.id !== courseId);
        state.myCourses = state.myCourses.filter(course => course.id !== courseId);
        
        // Clear selected course if it was deleted
        if (state.selectedCourse?.id === courseId) {
          state.selectedCourse = null;
        }
        
        state.error = null;
      })
      .addCase(deleteCourseAsync.rejected, (state, action) => {
        state.isDeleting = false;
        state.error = action.payload as string;
      });

    // Search courses
    builder
      .addCase(searchCoursesAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchCoursesAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.courses = action.payload;
        state.error = null;
      })
      .addCase(searchCoursesAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch my courses - supprimé car non implémenté
    // builder
    //   .addCase(fetchMyCoursesAsync.pending, (state) => {
    //     state.isLoading = true;
    //     state.error = null;
    //   })
    //   .addCase(fetchMyCoursesAsync.fulfilled, (state, action) => {
    //     state.isLoading = false;
    //     state.myCourses = action.payload;
    //     state.error = null;
    //   })
    //   .addCase(fetchMyCoursesAsync.rejected, (state, action) => {
    //     state.isLoading = false;
    //     state.error = action.payload as string;
    //   });

    // Fetch course stats
    builder
      .addCase(fetchCourseStatsAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCourseStatsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.stats = action.payload;
        state.error = null;
      })
      .addCase(fetchCourseStatsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Update meeting link group
    builder
      .addCase(updateCourseGroupMeetingLinkAsync.fulfilled, (state, action) => {
        const updatedGroup = action.payload;
        state.courses = state.courses.map(course => ({
          ...course,
          groups: course.groups.map(g => g.id === updatedGroup.id ? { ...g, meeting_link: updatedGroup.meeting_link } : g)
        }));
        if (state.selectedCourse) {
          state.selectedCourse = {
            ...state.selectedCourse,
            groups: state.selectedCourse.groups.map(g => g.id === updatedGroup.id ? { ...g, meeting_link: updatedGroup.meeting_link } : g)
          } as Course;
        }
      })
      .addCase(updateCourseGroupMeetingLinkAsync.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

// Actions
export const {
  clearError,
  setSearchQuery,
  setFilters,
  clearFilters,
  setCurrentPage,
  setCoursesPerPage,
  setSelectedCourse,
  clearSelectedCourse,
  addCourseLocally,
  updateCourseLocally,
  removeCourseLocally,
} = coursesSlice.actions;

// Sélecteurs
export const selectCourses = (state: { courses: CoursesState }) => state.courses.courses;
export const selectMyCourses = (state: { courses: CoursesState }) => state.courses.myCourses;
export const selectSelectedCourse = (state: { courses: CoursesState }) => state.courses.selectedCourse;
export const selectCoursesLoading = (state: { courses: CoursesState }) => state.courses.isLoading;
export const selectCoursesCreating = (state: { courses: CoursesState }) => state.courses.isCreating;
export const selectCoursesUpdating = (state: { courses: CoursesState }) => state.courses.isUpdating;
export const selectCoursesDeleting = (state: { courses: CoursesState }) => state.courses.isDeleting;
export const selectCoursesError = (state: { courses: CoursesState }) => state.courses.error;
export const selectCoursesFilters = (state: { courses: CoursesState }) => state.courses.filters;
export const selectSearchQuery = (state: { courses: CoursesState }) => state.courses.searchQuery;
export const selectCurrentPage = (state: { courses: CoursesState }) => state.courses.currentPage;
export const selectTotalPages = (state: { courses: CoursesState }) => state.courses.totalPages;
export const selectCoursesPerPage = (state: { courses: CoursesState }) => state.courses.coursesPerPage;
export const selectCourseStats = (state: { courses: CoursesState }) => state.courses.stats;

// Sélecteurs composés
export const selectFilteredCourses = (state: { courses: CoursesState }) => {
  const { courses, filters, searchQuery } = state.courses;
  
  let filteredCourses = courses;
  
  // Appliquer les filtres
  if (filters.type) {
    filteredCourses = filteredCourses.filter(course => course.type === filters.type);
  }
  
  if (filters.status) {
    filteredCourses = filteredCourses.filter(course => course.status === filters.status);
  }
  
  // Appliquer la recherche
  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filteredCourses = filteredCourses.filter(course =>
      course.title.toLowerCase().includes(query) ||
      course.description.toLowerCase().includes(query) ||
      course.short_description.toLowerCase().includes(query) ||
      course.type.toLowerCase().includes(query)
    );
  }
  
  return filteredCourses;
};

export const selectPaginatedCourses = (state: { courses: CoursesState }) => {
  const filteredCourses = selectFilteredCourses(state);
  const { currentPage, coursesPerPage } = state.courses;
  
  const startIndex = (currentPage - 1) * coursesPerPage;
  const endIndex = startIndex + coursesPerPage;
  
  return filteredCourses.slice(startIndex, endIndex);
};

export const selectCoursesStats = (state: { courses: CoursesState }) => {
  const courses = state.courses.courses;
  
  return {
    total: courses.length,
    active: courses.filter(course => course.status === 'active').length,
    completed: courses.filter(course => course.status === 'completed').length,
    byType: courses.reduce((acc, course) => {
      acc[course.type] = (acc[course.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
  };
};

// Reducer par défaut
export default coursesSlice.reducer;