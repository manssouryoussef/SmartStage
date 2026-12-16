// Couche d'acces aux donnees : les composants n'appellent jamais fetch directement.
// Toutes les fonctions parlent a l'API NestJS.

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'
const BASE = `${API_URL}/stages`

// Fonction utilitaire : lance la requete et transforme les erreurs HTTP en exceptions
async function request(url, options) {
  let response
  try {
    response = await fetch(url, options)
  } catch {
    // fetch echoue seulement si le serveur est injoignable
    throw new Error('Serveur indisponible. Verifiez que le backend est demarre.')
  }

  if (!response.ok) {
    if (response.status === 404) throw new Error('Offre introuvable.')
    let message = `Erreur ${response.status}`
    try {
      const body = await response.json()
      message = Array.isArray(body.message) ? body.message.join(', ') : body.message
    } catch {
      // corps non JSON : on garde le message par defaut
    }
    throw new Error(message)
  }
  return response.json()
}

const jsonOptions = (method, data) => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data),
})

export const getStages = () => request(BASE)

export const getStageById = (id) => request(`${BASE}/${id}`)

export const createStage = (data) => request(BASE, jsonOptions('POST', data))

export const updateStage = (id, data) =>
  request(`${BASE}/${id}`, jsonOptions('PATCH', data))

export const deleteStage = (id) => request(`${BASE}/${id}`, { method: 'DELETE' })
