// Fenetre de details d'une offre, avec fermeture, modification et suppression.
export default function StageDetails({ stage, onClose, onEdit, onDelete }) {
  return (
    <div
      className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-full w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{stage.titre}</h2>
            <p className="text-blue-700">{stage.entreprise}</p>
          </div>
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="text-2xl leading-none text-gray-400 hover:text-gray-700"
          >
            &times;
          </button>
        </div>

        <ul className="mt-4 space-y-1 text-sm text-gray-700">
          <li><strong>Ville :</strong> {stage.ville}</li>
          <li><strong>Domaine :</strong> {stage.domaine}</li>
          <li><strong>Duree :</strong> {stage.duree}</li>
        </ul>

        <p className="mt-4 text-gray-700">{stage.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => onEdit(stage)}
            className="rounded bg-amber-500 px-4 py-2 text-sm font-medium text-white hover:bg-amber-600"
          >
            Modifier
          </button>
          <button
            onClick={() => onDelete(stage)}
            className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Supprimer
          </button>
          <button
            onClick={onClose}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  )
}
