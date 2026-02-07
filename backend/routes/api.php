
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FileUploadController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\CourseController;
use App\Http\Controllers\Api\RevisionController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\Api\EnrollmentController;
use App\Http\Controllers\Api\MeetingLinkController;

// Routes d'authentification publiques
Route::post('/login', [AuthController::class, 'login'])->name('login');
Route::post('/register', [AuthController::class, 'register']);

// Routes pour upload de fichiers (publiques pour l'inscription)
Route::post('/upload/profile-picture', [FileUploadController::class, 'uploadProfilePicture']);
Route::post('/upload/document', [FileUploadController::class, 'uploadDocument']);
Route::get('/app-settings', [\App\Http\Controllers\Api\AppSettingsController::class, 'show']);

// Routes publiques des cours (pour l'affichage public)
Route::get('/courses', [CourseController::class, 'index']);
Route::get('/courses/{id}', [CourseController::class, 'show']);
Route::get('/courses/search', [CourseController::class, 'search']);
Route::get('/courses/stats', [CourseController::class, 'stats']);

// Routes publiques des révisions
Route::get('/revisions', [RevisionController::class, 'index']);
Route::get('/revisions/{id}', [RevisionController::class, 'show']);

// Routes protégées par Sanctum
Route::middleware('auth:sanctum')->group(function () {
    // Routes d'authentification
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/user/profile', [AuthController::class, 'updateProfile']);
    Route::put('/user/email', [AuthController::class, 'updateEmail']);
    Route::put('/user/password', [AuthController::class, 'updatePassword']);
    Route::post('/user/profile-picture', [AuthController::class, 'updateProfilePicture']);
    Route::post('/logout', [AuthController::class, 'logout']);
    // App Settings (public GET, admin/employee POST)
Route::middleware('auth:sanctum')->post('/app-settings', [\App\Http\Controllers\Api\AppSettingsController::class, 'store']);
    // Routes de gestion des fichiers
    Route::delete('/upload/profile-picture', [FileUploadController::class, 'deleteProfilePicture']);
    Route::delete('/upload/document', [FileUploadController::class, 'deleteDocument']);
    
    // Routes de gestion des utilisateurs
    Route::apiResource('users', UserController::class);
    Route::get('/users/search', [UserController::class, 'search']);
    Route::get('/users/stats', [UserController::class, 'stats']);
    Route::put('/profile', [UserController::class, 'updateProfile']);
    Route::post('/change-password', [UserController::class, 'changePassword']);
    
    // Routes des enseignants et étudiants
    Route::get('/teachers/{id}/courses', [UserController::class, 'getTeacherCourses']);
    Route::get('/students/{id}/courses', [UserController::class, 'getStudentCourses']);
    
    // Routes de gestion des cours (création, modification, suppression - auth requise)
    Route::post('/courses', [CourseController::class, 'store']);
    Route::put('/courses/{id}', [CourseController::class, 'update']);
    Route::delete('/courses/{id}', [CourseController::class, 'destroy']);
    Route::post('/courses/{id}/enroll', [CourseController::class, 'enrollStudent']);
    Route::delete('/courses/{id}/unenroll', [CourseController::class, 'unenrollStudent']);
    Route::get('/courses/{id}/enrollments', [CourseController::class, 'getEnrollments']);
    
    // Routes des matières
    Route::apiResource('subjects', CourseController::class);

    // Routes protégées des révisions (CRUD)
    Route::post('/revisions', [RevisionController::class, 'store']);
    Route::put('/revisions/{id}', [RevisionController::class, 'update']);
    Route::delete('/revisions/{id}', [RevisionController::class, 'destroy']);
    
    // Routes des paiements
    Route::apiResource('payments', PaymentController::class);
    Route::post('/payments/{id}/confirm', [PaymentController::class, 'confirm']);
    Route::post('/payments/{id}/reject', [PaymentController::class, 'reject']);
    Route::post('/payments/{id}/upload-proof', [PaymentController::class, 'uploadProof']);
    Route::get('/payments-stats', [PaymentController::class, 'stats']);
    // Paiements d'un utilisateur spécifique
    Route::get('/users/{userId}/payments', [PaymentController::class, 'userPayments']);
    
    // Routes des inscriptions
    Route::apiResource('enrollments', EnrollmentController::class);
    Route::post('/enrollments/{id}/activate', [EnrollmentController::class, 'activate']);
    Route::post('/enrollments/{id}/cancel', [EnrollmentController::class, 'cancel']);
    Route::get('/enrollments-stats', [EnrollmentController::class, 'stats']);
    Route::get('/users/{userId}/enrollments', [EnrollmentController::class, 'userEnrollments']);

    // Meeting link updates (atomic)
    Route::patch('/course-groups/{groupId}/meeting-link', [MeetingLinkController::class, 'updateCourseGroup']);
    Route::patch('/revision-modalities/{modalityId}/meeting-link', [MeetingLinkController::class, 'updateRevisionModality']);
    Route::delete('/revision-modalities/{modalityId}', [\App\Http\Controllers\Api\RevisionModalityController::class, 'destroy']);
    
    // Session status management
    Route::patch('/courses/{courseId}/groups/{groupIndex}/status', [\App\Http\Controllers\Api\SessionStatusController::class, 'toggleCourseGroupStatus']);
    Route::patch('/revision-modalities/{modalityId}/status', [\App\Http\Controllers\Api\SessionStatusController::class, 'toggleRevisionModalityStatus']);
    Route::get('/courses/{courseId}/groups/status', [\App\Http\Controllers\Api\SessionStatusController::class, 'getCourseGroupsStatus']);
    Route::get('/revisions/{revisionId}/modalities/status', [\App\Http\Controllers\Api\SessionStatusController::class, 'getRevisionModalitiesStatus']);

    // Session cancellations (per occurrence)
    Route::get('/session-cancellations', [\App\Http\Controllers\Api\SessionCancellationController::class, 'index']);
    Route::post('/session-cancellations', [\App\Http\Controllers\Api\SessionCancellationController::class, 'store']);
    Route::delete('/session-cancellations/{id}', [\App\Http\Controllers\Api\SessionCancellationController::class, 'destroy']);
});