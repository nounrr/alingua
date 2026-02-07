
import React, { useEffect, useState } from 'react';
import { SettingsService } from '../services/settingsService';
import { useI18n } from '../i18n/I18nProvider';

interface ButtonSetting {
  id?: number;
  final_exam_link: string;
  final_exam_label: string;
  show_final_exam_btn: boolean;
}

const AdminSettingsTestPage: React.FC = () => {
  const { t } = useI18n();
  const [buttons, setButtons] = useState<ButtonSetting[]>([]);
  const [rawSettings, setRawSettings] = useState<any>(null);
  const [form, setForm] = useState<ButtonSetting | null>(null);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSettings = async () => {
      setLoading(true);
      setError(null);
      try {
        const svc = new SettingsService();
        const settingsArr = await svc.getSettings();
        setRawSettings(settingsArr);
        if (Array.isArray(settingsArr)) {
          setButtons(settingsArr);
        } else {
          setButtons([]);
        }
        console.log('Loaded settings:', settingsArr);
      } catch (e: any) {
        setError(e?.message || 'Failed to load settings');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleEdit = (idx: number) => {
    setEditIndex(idx);
    setForm({ ...buttons[idx] });
    setShowForm(true);
    setSuccess(false);
    setError(null);
  };

  const handleAddNew = () => {
    setEditIndex(null);
    setForm({ final_exam_link: '', final_exam_label: '', show_final_exam_btn: false });
    setShowForm(true);
    setSuccess(false);
    setError(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setError(null);
    setSuccess(false);
    try {
      const svc = new SettingsService();
      await svc.saveSettings(form);
      // Refetch after save to get latest from backend
      const updated = await svc.getSettings();
      if (Array.isArray(updated)) {
        setButtons(updated);
      }
      setSuccess(true);
      setEditIndex(null);
      setForm(null);
      setShowForm(false);
    } catch (e: any) {
      setError(e?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
     
  <h1 className="text-3xl font-extrabold mb-6">Paramètres des Boutons Examens</h1>
      <div className="mb-8">
        <button
          className="px-4 py-2 bg-pistachio-dark text-white rounded font-semibold hover:bg-lime-900"
          onClick={handleAddNew}
        >Ajouter un nouveau bouton</button>
      </div>
      <table className="w-full mb-8 border rounded shadow">
        <thead>
          <tr className="bg-slate-100">
            <th className="p-2">Lien</th>
            <th className="p-2">Libellé</th>
            <th className="p-2">Afficher</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {buttons.length === 0 ? (
            <tr><td colSpan={4} className="text-center p-4 text-slate-400">Aucun bouton enregistré</td></tr>
          ) : (
            
            buttons.map((btn, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2 break-all">{btn.final_exam_link}</td>
                <td className="p-2">{btn.final_exam_label}</td>
                <td className="p-2 text-center">{btn.show_final_exam_btn ? 'Oui' : 'Non'}</td>
                <td className="p-2">
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded mr-2"
                    onClick={() => handleEdit(idx)}
                  >Modifier</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {showForm && form && (
        <form onSubmit={handleSave} className="space-y-6 bg-white p-6 rounded-xl shadow-lg border">
          <div>
            <label className="block font-semibold mb-1">Lien vers l'examen</label>
            <input
              type="url"
              className="w-full border rounded px-3 py-2"
              value={form.final_exam_link}
              onChange={e => setForm(f => ({ ...f, final_exam_link: e.target.value }))}
              placeholder="https://..."
              required
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">Libellé du bouton</label>
            <input
              type="text"
              className="w-full border rounded px-3 py-2"
              value={form.final_exam_label}
              onChange={e => setForm(f => ({ ...f, final_exam_label: e.target.value }))}
              placeholder="Examen final"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="showFinalExam"
              checked={form.show_final_exam_btn}
              onChange={e => setForm(f => ({ ...f, show_final_exam_btn: e.target.checked }))}
            />
            <label htmlFor="showFinalExam">Afficher le bouton dans le menu</label>
          </div>
          <button
            type="submit"
            className="px-6 py-2 bg-pistachio-dark text-white rounded font-semibold hover:bg-lime-900"
            disabled={saving}
          >
            {saving ? 'Enregistrement...' : editIndex !== null ? 'Modifier' : 'Ajouter'}
          </button>
          {success && <div className="text-green-600 font-semibold">Bouton enregistré !</div>}
          {error && <div className="text-red-600 font-semibold">{error}</div>}
        </form>
      )}
      {loading && <div className="mt-4 text-slate-500">Chargement...</div>}
    </div>
  );
};

export default AdminSettingsTestPage;
