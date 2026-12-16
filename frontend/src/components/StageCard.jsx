// Carte d'une offre. Recoit l'offre et la fonction de consultation via les props.
export default function StageCard({ stage, onSelect }) {
  return (
    <article
      onClick={() => onSelect(stage.id)}
      className="flex cursor-pointer flex-col rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md"
    >
      <h2 className="text-lg font-semibold text-gray-900">{stage.titre}</h2>
      <p className="mt-1 text-sm font-medium text-blue-700">{stage.entreprise}</p>

      <dl className="mt-3 space-y-1 text-sm text-gray-600">
        <div className="flex gap-2">
          <dt className="font-medium">Ville :</dt>
          <dd>{stage.ville}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">Domaine :</dt>
          <dd>{stage.domaine}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="font-medium">Duree :</dt>
          <dd>{stage.duree}</dd>
        </div>
      </dl>

      <button
        onClick={(e) => {
          e.stopPropagation() // evite de declencher aussi le clic sur la carte
          onSelect(stage.id)
        }}
        className="mt-4 self-start rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        Voir les details
      </button>
    </article>
  )
}
