import { BaseApiService } from './baseApi';

export interface SessionStatusToggleRequest {
    status: 'active' | 'inactive';
}

export interface CourseGroupStatusRequest extends SessionStatusToggleRequest {
    course_id: number;
    group_index: number;
}

export interface RevisionModalityStatusRequest extends SessionStatusToggleRequest {
    modality_id: number;
}

export interface CourseGroupStatus {
    index: number;
    day: string;
    time: string;
    status: 'active' | 'inactive';
}

export interface RevisionModalityStatus {
    id: number;
    delivery_type: string;
    session_type: string;
    day: string;
    time: string;
    status: 'active' | 'inactive';
}

class SessionStatusService extends BaseApiService {
    /**
     * Toggle course group status
     */
    async toggleCourseGroupStatus(courseId: number, groupIndex: number, status: 'active' | 'inactive') {
        console.log('🟡 sessionStatusService.toggleCourseGroupStatus called with:', { courseId, groupIndex, status });
        const result = await this.makeRequest(`/courses/${courseId}/groups/${groupIndex}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                course_id: courseId,
                group_index: groupIndex,
                status
            })
        });
        console.log('🟡 sessionStatusService.toggleCourseGroupStatus result:', result);
        return result;
    }

    /**
     * Toggle revision modality status
     */
    async toggleRevisionModalityStatus(modalityId: number, status: 'active' | 'inactive') {
        console.log('🟡 sessionStatusService.toggleRevisionModalityStatus called with:', { modalityId, status });
        const result = await this.makeRequest(`/revision-modalities/${modalityId}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                modality_id: modalityId,
                status
            })
        });
        console.log('🟡 sessionStatusService.toggleRevisionModalityStatus result:', result);
        return result;
    }

    /**
     * Get course groups status
     */
    async getCourseGroupsStatus(courseId: number): Promise<CourseGroupStatus[]> {
        const response = await this.makeRequest<{success: boolean; data: CourseGroupStatus[]}>(`/courses/${courseId}/groups/status`, {
            method: 'GET'
        });
        return response.data;
    }

    /**
     * Get revision modalities status
     */
    async getRevisionModalitiesStatus(revisionId: number): Promise<RevisionModalityStatus[]> {
        const response = await this.makeRequest<{success: boolean; data: RevisionModalityStatus[]}>(`/revisions/${revisionId}/modalities/status`, {
            method: 'GET'
        });
        return response.data;
    }
}

export const sessionStatusService = new SessionStatusService();