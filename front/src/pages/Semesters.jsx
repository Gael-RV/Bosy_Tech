import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Search, Calendar, Clock, Users } from 'lucide-react';
import Modal from '../components/Modal';

const API_URL = 'http://localhost:5000';

const Semesters = () => {
  const [semesters, setSemesters] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSemester, setEditingSemester] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    nom_semestre: '',
    annee: new Date().getFullYear()
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [semestersRes, notesRes] = await Promise.all([
        axios.get(`${API_URL}/semestres`),
        axios.get(`${API_URL}/notes`)
      ]);
      setSemesters(semestersRes.data);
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
      if (editingSemester) {
        await axios.put(`${API_URL}/semestres/${editingSemester.id_semestre}`, formData);
      } else {
        await axios.post(`${API_URL}/semestres`, formData);
      }
      fetchData();
      handleCloseModal();
    } catch (error) {
      console.error('Erreur:', error);
      alert('Erreur lors de l\'opération');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce semestre ?')) {
      try {
        await axios.delete(`${API_URL}/semestres/${id}`);
        fetchData();
      } catch (error) {
        console.error('Erreur:', error);
        alert('Erreur lors de la suppression');
      }
    }
  };

  const handleEdit = (semester) => {
    setEditingSemester(semester);
    setFormData({
      nom_semestre: semester.nom_semestre,
      annee: semester.annee
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingSemester(null);
    setFormData({ nom_semestre: '', annee: new Date().getFullYear() });
  };

  const getNotesCount = (semesterId) => {
    return notes.filter(n => n.id_semestre === semesterId).length;
  };

  const filteredSemesters = semesters.filter(semester =>
    semester.nom_semestre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    semester.annee.toString().includes(searchTerm)
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">Chargement des semestres...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Semestres</h1>
          <p className="text-gray-500 mt-1">Gestion des semestres académiques</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-[#50b3a4] text-white px-4 py-2 rounded-lg flex items-center hover:bg-linear-to-b from-[#38B8B5] via-[#3CA5C7] to-[#4C7EF5] transition-colors shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nouveau semestre
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {filteredSemesters.map((semester) => {
          const notesCount = getNotesCount(semester.id_semestre);
          return (
            <div key={semester.id_semestre} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mr-3">
                    <Calendar className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{semester.nom_semestre}</h3>
                    <p className="text-sm text-gray-500">Année {semester.annee}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(semester)}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                  <button
                    onClick={() => handleDelete(semester.id_semestre)}
                    className="p-1 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-gray-400 mr-2" />
                  <span className="text-sm text-gray-600">{notesCount} notes enregistrées</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  notesCount > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                }`}>
                  {notesCount > 0 ? 'Actif' : 'Inactif'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={editingSemester ? 'Modifier le semestre' : 'Ajouter un semestre'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du semestre</label>
            <input
              type="text"
              value={formData.nom_semestre}
              onChange={(e) => setFormData({...formData, nom_semestre: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Ex: Semestre 1"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Année</label>
            <input
              type="number"
              value={formData.annee}
              onChange={(e) => setFormData({...formData, annee: parseInt(e.target.value)})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              min="2020"
              max="2030"
              required
            />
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
              className="px-4 py-2 bg-[#50b3a4] text-white rounded-lg hover:bg-linear-to-b from-[#38B8B5] via-[#3CA5C7] to-[#4C7EF5] transition-colors"
            >
              {editingSemester ? 'Modifier' : 'Ajouter'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Semesters;