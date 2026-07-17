import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Search, GraduationCap, Users, TrendingUp, Calendar } from 'lucide-react';
import Modal from '../components/Modal';

const API_URL = 'http://localhost:5000';

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    nom_classe: '',
    niveau: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [classesRes, studentsRes, notesRes] = await Promise.all([
        axios.get(`${API_URL}/classes`),
        axios.get(`${API_URL}/etudiant`),
        axios.get(`${API_URL}/notes`)
      ]);
      setClasses(classesRes.data);
      setStudents(studentsRes.data);
      setNotes(notesRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Erreur:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingClass) {
        await axios.put(`${API_URL}/classes/${editingClass.id_classe}`, formData);
      } else {
        await axios.post(`${API_URL}/classes`, formData);
      }
      fetchData();
      handleCloseModal();
    } catch (error) {
      console.error('Erreur:', error);
      alert(error.response?.data?.message || 'Erreur lors de l\'opération');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) {
      try {
        await axios.delete(`${API_URL}/classes/${id}`);
        fetchData();
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleEdit = (classe) => {
    setEditingClass(classe);
    setFormData({
      nom_classe: classe.nom_classe,
      niveau: classe.niveau
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingClass(null);
    setFormData({
      nom_classe: '',
      niveau: ''
    });
  };

  // Statistiques dynamiques pour chaque classe
  const getClassStats = (classeId) => {
    const classStudents = students.filter(s => s.id_classe === classeId);
    const studentIds = classStudents.map(s => s.id_etudiant);
    
    // Notes des étudiants de cette classe
    const classNotes = notes.filter(n => studentIds.includes(n.id_etudiant));
    
    // Calcul de la moyenne de la classe
    const avgNote = classNotes.length > 0 
      ? classNotes.reduce((sum, n) => sum + parseFloat(n.note), 0) / classNotes.length 
      : 0;
    
    // Nombre de matières différentes
    const subjectsCount = new Set(classNotes.map(n => n.id_matiere)).size;
    
    return {
      studentCount: classStudents.length,
      avgNote: avgNote.toFixed(2),
      subjectsCount: subjectsCount,
      totalNotes: classNotes.length
    };
  };

  const filteredClasses = classes.filter(classe =>
    classe.nom_classe.toLowerCase().includes(searchTerm.toLowerCase()) ||
    classe.niveau.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const niveauColors = {
    '1ère': 'bg-blue-100 text-blue-800',
    '2ème': 'bg-green-100 text-green-800',
    '3ème': 'bg-purple-100 text-purple-800',
    '4ème': 'bg-orange-100 text-orange-800',
    '5ème': 'bg-pink-100 text-pink-800',
    '6ème': 'bg-indigo-100 text-indigo-800'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">Chargement des classes...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Classes</h1>
          <p className="text-gray-500 mt-1">Gestion des classes et niveaux</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#50b3a4] text-white px-4 py-2 rounded-lg flex items-center hover:bg-linear-to-b from-[#38B8B5] via-[#3CA5C7] to-[#4C7EF5] transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouvelle classe
        </button>
      </div>

      {/* Statistiques globales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total classes</p>
              <p className="text-2xl font-bold text-gray-900">{classes.length}</p>
            </div>
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-indigo-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total étudiants</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Moyenne générale</p>
              <p className="text-2xl font-bold text-gray-900">
                {notes.length > 0 
                  ? (notes.reduce((sum, n) => sum + parseFloat(n.note), 0) / notes.length).toFixed(2)
                  : '0.00'}
              </p>
            </div>
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total notes</p>
              <p className="text-2xl font-bold text-gray-900">{notes.length}</p>
            </div>
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher une classe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Niveau</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Étudiants</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Moyenne</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Matières</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredClasses.map((classe) => {
                const stats = getClassStats(classe.id_classe);
                return (
                  <tr key={classe.id_classe} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                          <GraduationCap className="w-5 h-5 text-indigo-600" />
                        </div>
                        <span className="font-medium text-gray-900">{classe.nom_classe}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${niveauColors[classe.niveau] || 'bg-gray-100 text-gray-800'}`}>
                        {classe.niveau}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 text-gray-400 mr-2" />
                        <span className="text-gray-900">{stats.studentCount}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        parseFloat(stats.avgNote) >= 12 ? 'bg-green-100 text-green-800' :
                        parseFloat(stats.avgNote) >= 10 ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {stats.avgNote}/20
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-900">{stats.subjectsCount}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        stats.studentCount > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {stats.studentCount > 0 ? 'Active' : 'Vide'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleEdit(classe)}
                        className="text-indigo-600 hover:text-indigo-900 mr-3 transition-colors"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(classe.id_classe)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        disabled={stats.studentCount > 0}
                        title={stats.studentCount > 0 ? "Impossible de supprimer une classe avec des étudiants" : ""}
                      >
                        <Trash2 className={`w-5 h-5 ${stats.studentCount > 0 ? 'opacity-50 cursor-not-allowed' : ''}`} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingClass ? 'Modifier la classe' : 'Ajouter une classe'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la classe</label>
            <input
              type="text"
              value={formData.nom_classe}
              onChange={(e) => setFormData({...formData, nom_classe: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ex: 3ème A"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Niveau</label>
            <select
              value={formData.niveau}
              onChange={(e) => setFormData({...formData, niveau: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            >
              <option value="">Sélectionner un niveau</option>
              <option value="1ère">1ère</option>
              <option value="2ème">2ème</option>
              <option value="3ème">3ème</option>
              <option value="4ème">4ème</option>
              <option value="5ème">5ème</option>
              <option value="6ème">6ème</option>
            </select>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleCloseModal}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {editingClass ? 'Modifier' : 'Ajouter'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Classes;