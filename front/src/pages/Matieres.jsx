import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, BookOpen, Search } from 'lucide-react';

const API_URL = 'http://localhost:5000';

function Matieres() {
  const [matieres, setMatieres] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    nom_matiere: '',
    coefficient: 1
  });

  useEffect(() => {
    fetchMatieres();
  }, []);

  const fetchMatieres = async () => {
    try {
      const response = await axios.get(`${API_URL}/matieres`);
      setMatieres(response.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/matieres/${editingId}`, formData);
      } else {
        await axios.post(`${API_URL}/matieres`, formData);
      }
      fetchMatieres();
      setShowForm(false);
      setEditingId(null);
      setFormData({ nom_matiere: '', coefficient: 1 });
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr ?')) {
      try {
        await axios.delete(`${API_URL}/matieres/${id}`);
        fetchMatieres();
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  const handleEdit = (matiere) => {
    setEditingId(matiere.id_matiere);
    setFormData({
      nom_matiere: matiere.nom_matiere,
      coefficient: matiere.coefficient
    });
    setShowForm(true);
  };

  const filteredMatieres = matieres.filter(m =>
    m.nom_matiere.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Gestion des Matières</h2>
          <p className="text-gray-600 text-sm">Liste des matières enseignées</p>
        </div>
        <button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ nom_matiere: '', coefficient: 1 }); }} className="flex items-center space-x-2 bg-[#50b3a4] hover:bg-linear-to-b from-[#38B8B5] via-[#3CA5C7] to-[#4C7EF5] text-white px-4 py-2 rounded-xl transition duration-200 shadow-lg shadow-indigo-200">
          <Plus className="w-5 h-5" />
          <span>{showForm ? 'Annuler' : 'Ajouter une matière'}</span>
        </button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input type="text" placeholder="Rechercher une matière..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nom de la matière</label>
              <input type="text" required value={formData.nom_matiere} onChange={(e) => setFormData({ ...formData, nom_matiere: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Ex: Mathématiques" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Coefficient</label>
              <input type="number" required min="1" max="10" value={formData.coefficient} onChange={(e) => setFormData({ ...formData, coefficient: parseInt(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <button type="submit" className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-xl transition duration-200">{editingId ? 'Modifier' : 'Ajouter'}</button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMatieres.map((matiere) => (
          <div key={matiere.id_matiere} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-green-100 rounded-xl">
                  <BookOpen className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{matiere.nom_matiere}</h3>
                  <p className="text-sm text-gray-500">Coefficient: {matiere.coefficient}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button onClick={() => handleEdit(matiere)} className="text-indigo-600 hover:text-indigo-900"><Edit className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(matiere.id_matiere)} className="text-red-600 hover:text-red-900"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Matieres;