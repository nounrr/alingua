import { BaseApiService } from './baseApi';

export interface RevisionModalityApi {
  id: number;
  revision_id: number;
  delivery_type: 'Online' | 'In-Person';
  session_type: 'Written' | 'Oral' | 'Both';
  day: string;
  time: string;
  price: number;
  instructor_id: number;
  meeting_link?: string | null;
  capacity: number;
  status: 'active' | 'inactive' | 'full';
  instructor?: {
    id: number;
    firstName: string;
    lastName: string;
  };
}

export interface RevisionApi {
  id: number;
  title: string;
  description: string;
  short_description: string;
  image_url: string | null;
  duration_months: number;
  sessions_per_month: number;
  status: 'active' | 'inactive' | 'completed';
  active_modalities?: RevisionModalityApi[]; // from relation activeModalities
  modalities?: RevisionModalityApi[]; // when created/updated
}

// Frontend adapted shape (to stay compatible with existing components if needed)
export interface AdaptedRevisionModalityOption {
  id: number; // ID de la modalité pour l'inscription
  type: 'Written' | 'Oral' | 'Both';
  day: string;
  time: string;
  price: number;
  instructorId: number;
  instructorName?: string;
  meetingLink?: string | null;
  capacity: number;
  status: string;
}

export interface AdaptedRevisionModalityGroup {
  type: 'Online' | 'In-Person';
  options: AdaptedRevisionModalityOption[];
}

export interface AdaptedRevision {
  id: number;
  title: string;
  shortDescription: string;
  description: string;
  imageUrl: string | null;
  durationMonths: number;
  sessionsPerMonth: number;
  status: string;
  modalities: AdaptedRevisionModalityGroup[];
}

export interface RevisionFilters {
  status?: string;
  delivery_type?: 'Online' | 'In-Person';
  session_type?: 'Written' | 'Oral' | 'Both';
  search?: string;
}

export interface CreateRevisionData {
  title: string;
  description: string;
  short_description: string;
  image_url?: string | null;
  duration_months: number;
  sessions_per_month: number;
  status?: 'active' | 'inactive' | 'completed';
  modalities?: Array<{
    delivery_type: 'Online' | 'In-Person';
    session_type: 'Written' | 'Oral' | 'Both';
    day: string;
    time: string;
    price: number;
    instructor_id: number;
    meeting_link?: string | null;
    capacity?: number;
    status?: 'active' | 'inactive' | 'full';
  }>;
}

export interface UpdateRevisionData extends Partial<CreateRevisionData> {}

class RevisionService extends BaseApiService {
  private adaptOne(api: RevisionApi): AdaptedRevision {
    const modalities = (api.active_modalities || api.modalities || []);
    const grouped: Record<string, AdaptedRevisionModalityGroup> = {};
    modalities.forEach(m => {
      if (!grouped[m.delivery_type]) {
        grouped[m.delivery_type] = { type: m.delivery_type, options: [] };
      }
      grouped[m.delivery_type].options.push({
        id: m.id, // ID de la modalité pour l'inscription
        type: m.session_type,
        day: m.day,
        time: m.time,
        price: Number(m.price),
        instructorId: m.instructor_id,
        instructorName: m.instructor ? `${m.instructor.firstName} ${m.instructor.lastName}` : undefined,
        meetingLink: m.meeting_link || undefined,
        capacity: m.capacity,
        status: m.status,
      });
    });

    return {
      id: api.id,
      title: api.title,
      shortDescription: api.short_description,
      description: api.description,
      imageUrl: api.image_url,
      durationMonths: api.duration_months,
      sessionsPerMonth: api.sessions_per_month,
      status: api.status,
      modalities: Object.values(grouped),
    };
  }

  async getAll(filters: RevisionFilters = {}, isAdminRequest?: boolean): Promise<AdaptedRevision[]> {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k,v]) => { if (v) params.append(k, String(v)); });
    
    if (isAdminRequest) {
      params.append('admin', '1');
    }
    
    const query = params.toString() ? `?${params.toString()}` : '';
    
    const headers: Record<string, string> = {};
    if (isAdminRequest) {
      headers['X-Admin-Request'] = '1';
    }
    
    const data = await this.makeRequest<RevisionApi[]>(`/revisions${query}`, { headers });
    return data.map(r => this.adaptOne(r));
  }

  async getById(id: number, isAdminRequest?: boolean): Promise<AdaptedRevision> {
    const headers: Record<string, string> = {};
    const params = new URLSearchParams();
    
    if (isAdminRequest) {
      headers['X-Admin-Request'] = '1';
      params.append('admin', '1');
    }
    
    const queryString = params.toString();
    const url = `/revisions/${id}${queryString ? `?${queryString}` : ''}`;
    
    const data = await this.makeRequest<RevisionApi>(url, { headers });
    return this.adaptOne(data);
  }

  async create(payload: CreateRevisionData): Promise<AdaptedRevision> {
    const data = await this.makeRequest<RevisionApi>(`/revisions`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
    return this.adaptOne(data);
  }

  async update(id: number, payload: UpdateRevisionData): Promise<AdaptedRevision> {
    const data = await this.makeRequest<RevisionApi>(`/revisions/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
    return this.adaptOne(data);
  }

  async delete(id: number): Promise<void> {
    await this.makeRequest(`/revisions/${id}`, { method: 'DELETE' });
  }

  /**
   * Mettre à jour (ou vider) le meeting_link d'une modality de révision
   */
  async updateRevisionModalityMeetingLink(modalityId: number, meetingLink: string | null): Promise<RevisionModalityApi> {
    const data = await this.makeRequest<{ success: boolean; data: RevisionModalityApi }>(`/revision-modalities/${modalityId}/meeting-link`, {
      method: 'PATCH',
      body: JSON.stringify({ meeting_link: meetingLink }),
    });
    return data.data;
  }

  async deleteRevisionModality(modalityId: number): Promise<void> {
    await this.makeRequest(`/revision-modalities/${modalityId}`, { method: 'DELETE' });
  }
}

export const revisionService = new RevisionService();
