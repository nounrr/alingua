import { BaseApiService } from './baseApi';

export interface AppSettings {
  final_exam_link?: string;
  final_exam_label?: string;
  show_final_exam_btn?: boolean;
  [key: string]: any;
}

export class SettingsService extends BaseApiService {
  async saveSettings(settings: Partial<AppSettings>): Promise<void> {
    // POST or PATCH to /app-settings (backend must check admin/employee)
    await this.makeRequest('/app-settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings),
    });
  }
  async getSettings(): Promise<AppSettings | null> {
    try {
      // Expecting backend route GET /api/app-settings returning a JSON object
      const json = await this.makeRequest<AppSettings>('/app-settings', { method: 'GET' });
      return json || null;
    } catch (e) {
      // Graceful fallback when endpoint is missing or unreachable
      console.warn('SettingsService.getSettings failed, falling back to env/localStorage:', e);
      try {
        const ls = localStorage.getItem('app_settings');
        if (ls) return JSON.parse(ls);
      } catch {}
      return null;
    }
  }
}

export const getDefaultFinalExamLink = (): { url?: string; label?: string } => {
  const envUrl = (import.meta as any).env?.VITE_FINAL_EXAM_LINK as string | undefined;
  const envLabel = (import.meta as any).env?.VITE_FINAL_EXAM_LABEL as string | undefined;
  try {
    const lsUrl = localStorage.getItem('final_exam_link') || undefined;
    const lsLabel = localStorage.getItem('final_exam_label') || undefined;
    return { url: lsUrl || envUrl, label: lsLabel || envLabel };
  } catch {
    return { url: envUrl, label: envLabel };
  }
};
