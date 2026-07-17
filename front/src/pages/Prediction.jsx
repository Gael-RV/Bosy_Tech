import { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, Users, Calendar, Award } from 'lucide-react';

const API_URL = 'http://localhost:5000';

function Prediction() {
  const [etudiants, setEtudiants] = useState([]);
  const [selectedEtudiant, setSelectedEtudiant] = useState('');
  const [predictionData, setPredictionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEtudiants();
  }, []);

  const fetchEtudiants = async () => {
    try {
      const response = await axios.get(`${API_URL}/etudiant`);
      setEtudiants(response.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handlePredict = async () => {
    if (!selectedEtudiant) {
      setError('Veuillez sélectionner un étudiant');
      return;
    }

    setLoading(true);
    setError('');
    setPredictionData(null);

    try {
      const response = await axios.get(`${API_URL}/prediction/${selectedEtudiant}`);
      setPredictionData(response.data);
    } catch (error) {
      setError('Erreur lors du calcul de la prédiction');
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
     
    }
  };

  const getEtudiantName = (id) => {
    const etudiant = etudiants.find(e => e.id_etudiant === id);
    return etudiant ? `${etudiant.prenom} ${etudiant.nom}` : '';
  };

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Prédiction des Notes</h2>
        <p className="text-gray-600 text-sm">Anticipez les performances futures des étudiants</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Sélectionner un étudiant</label>
            <select
              value={selectedEtudiant}
              onChange={(e) => setSelectedEtudiant(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Choisir un étudiant</option>
              {etudiants.map((etudiant) => (
                <option key={etudiant.id_etudiant} value={etudiant.id_etudiant}>
                  {etudiant.prenom} {etudiant.nom}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <button
              onClick={handlePredict}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl transition duration-200 disabled:opacity-50 shadow-lg shadow-indigo-200"
            >
              {loading ? 'Calcul en cours...' : 'Calculer la prédiction'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl">
            {error}
          </div>
        )}
      </div>

      {predictionData && (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 shadow-lg text-white">
            <h3 className="text-lg font-semibold mb-4">Résultats pour {getEtudiantName(selectedEtudiant)}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="text-sm opacity-80">Moyenne Actuelle</p>
                <p className="text-3xl font-bold">
                  {predictionData.moyenne_actuelle ? predictionData.moyenne_actuelle.toFixed(2) : 'N/A'}/20
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="text-sm opacity-80">Prédiction Finale</p>
                <p className="text-3xl font-bold">
                  {predictionData.prediction && predictionData.prediction.length > 0 
                    ? predictionData.prediction[predictionData.prediction.length - 1].moyenne_predite 
                    : 'N/A'}/20
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl">
                <p className="text-sm opacity-80">Tendance</p>
                <p className="text-xl font-semibold">
                  {predictionData.prediction && predictionData.prediction.length > 0 && 
                   predictionData.moyenne_actuelle !== null ? (
                    parseFloat(predictionData.prediction[predictionData.prediction.length - 1].moyenne_predite) > 
                    parseFloat(predictionData.moyenne_actuelle) ? (
                      <span className="text-green-300">En progression</span>
                    ) : parseFloat(predictionData.prediction[predictionData.prediction.length - 1].moyenne_predite) < 
                      parseFloat(predictionData.moyenne_actuelle) ? (
                      <span className="text-red-300"> En baisse</span>
                    ) : (
                      <span className="text-gray-300"> Stable</span>
                    )
                  ) : 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900">Évolution prévue</h4>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semaine</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Moyenne Prédite</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {predictionData.prediction && predictionData.prediction.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Semaine {item.semaine}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.moyenne_predite >= 10 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {item.moyenne_predite}/20
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.moyenne_predite >= 10 ? ' Réussite' : ' En dessous de la moyenne'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {!predictionData && !loading && !error && (
        <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-lg text-gray-500">Sélectionnez un étudiant pour voir sa prédiction</p>
          <p className="text-sm text-gray-400 mt-2">La prédiction est basée sur la méthode d'Euler</p>
        </div>
      )}
    </div>
  );
}

export default Prediction;