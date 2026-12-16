import { useEffect, useState } from 'react'
import Header from './components/Header'
import StageCard from './components/StageCard'
import StageDetails from './components/StageDetails'
import StageForm from './components/StageForm'
import {
  getStages,
  getStageById,
  createStage,
  updateStage,
  deleteStage,
} from './services/stageService'

export default function App() {
  // --- Etats ---
  const [stages, setStages] = useState([])            // liste des offres
  const [loading, setLoading] = useState(true)        // chargement en cours
  const [error, setError] = useState('')              // message d'erreur
  const [search, setSearch] = useState('')            // recherche par titre
  const [ville, setVille] = useState('')              // filtre par ville
  const [selected, setSelected] = useState(null)      // stage affiche en details
  const [formOpen, setFormOpen] = useState(false)     // formulaire visible ?
  const [editing, setEditing] = useState(null)        // stage en cours de modification

  // Charge (ou recharge) la liste depuis l'API
  const loadStages = async () => {
    try {
      setError('')
      setStages(await getStages())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Chargement initial au montage du composant
  useEffect(() => {
    loadStages()
  }, [])

  // --- Filtrage cote client ---
  const villes = [...new Set(stages.map((s) => s.ville))].sort()
  const filtered = stages.filter(
    (s) =>
      s.titre.toLowerCase().includes(search.toLowerCase()) &&
      (ville === '' || s.ville === ville),
  )

  const resetFilters = () => {
    setSearch('')
    setVille('')
  }

  // --- Actions ---
  const handleSelect = async (id) => {
    try {
      setError('')
      setSelected(await getStageById(id)) // charge les details depuis l'API
    } catch (err) {
      setError(err.message)
      loadStages() // l'offre a peut-etre ete supprimee : on resynchronise
    }
  }

  const handleSubmit = async (data) => {
    try {
      setError('')
      if (editing) await updateStage(editing.id, data)
      else await createStage(data)
      setFormOpen(false)
      setEditing(null)
      await loadStages() // actualise la liste apres l'operation
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (stage) => {
    if (!window.confirm(`Supprimer l'offre "${stage.titre}" ?`)) return
    try {
      setError('')
      await deleteStage(stage.id)
      setSelected(null)
      await loadStages()
    } catch (err) {
      setError(err.message)
    }
  }

  const openAdd = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const openEdit = (stage) => {
    setSelected(null)
    setEditing(stage)
    setFormOpen(true)
  }

  const closeForm = () => {
    setFormOpen(false)
    setEditing(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* Barre de recherche, filtre et actions */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par titre..."
            className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none md:flex-1"
          />
          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            className="rounded border border-gray-300 bg-white px-3 py-2 text-sm"
          >
            <option value="">Toutes les villes</option>
            {villes.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
          <button
            onClick={resetFilters}
            className="rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Reinitialiser
          </button>
          <button
            onClick={openAdd}
            className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            + Ajouter une offre
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <p className="mt-8 text-center text-gray-500">Chargement des offres...</p>
        ) : (
          <>
            <p className="mt-4 text-sm text-gray-600">
              {filtered.length} resultat{filtered.length > 1 ? 's' : ''}
            </p>

            {filtered.length === 0 ? (
              <p className="mt-8 text-center text-gray-500">
                Aucune offre ne correspond a votre recherche.
              </p>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((stage) => (
                  <StageCard key={stage.id} stage={stage} onSelect={handleSelect} />
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {selected && (
        <StageDetails
          stage={selected}
          onClose={() => setSelected(null)}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}

      {formOpen && (
        <StageForm stage={editing} onSubmit={handleSubmit} onCancel={closeForm} />
      )}
    </div>
  )
}
