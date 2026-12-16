import { useState } from 'react'

const EMPTY = {
  titre: '',
  entreprise: '',
  ville: '',
  domaine: '',
  duree: '',
  description: '',
}

const inputClass =
  'mt-1 w-full rounded border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none'

// Formulaire utilise pour l'ajout (stage = null) et la modification (stage = offre existante)
export default function StageForm({ stage, onSubmit, onCancel }) {
  const [form, setForm] = useState(
    stage
      ? {
          titre: stage.titre,
          entreprise: stage.entreprise,
          ville: stage.ville,
          domaine: stage.domaine,
          duree: stage.duree,
          description: stage.description,
        }
      : EMPTY,
  )
  const [saving, setSaving] = useState(false)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    await onSubmit(form)
    setSaving(false)
  }

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/50 p-4"
      onClick={onCancel}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-full w-full max-w-lg space-y-3 overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
      >
        <h2 className="text-xl font-bold text-gray-900">
          {stage ? "Modifier l'offre" : 'Ajouter une offre'}
        </h2>

        <label className="block text-sm font-medium text-gray-700">
          Titre
          <input name="titre" value={form.titre} onChange={handleChange} maxLength={150} required className={inputClass} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Entreprise
          <input name="entreprise" value={form.entreprise} onChange={handleChange} maxLength={100} required className={inputClass} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-medium text-gray-700">
            Ville
            <input name="ville" value={form.ville} onChange={handleChange} maxLength={100} required className={inputClass} />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Duree
            <input name="duree" value={form.duree} onChange={handleChange} maxLength={50} required placeholder="ex : 2 mois" className={inputClass} />
          </label>
        </div>
        <label className="block text-sm font-medium text-gray-700">
          Domaine
          <input name="domaine" value={form.domaine} onChange={handleChange} maxLength={100} required className={inputClass} />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} required className={inputClass} />
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  )
}
