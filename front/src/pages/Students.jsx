import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Search, Activity } from 'lucide-react';
import Modal from '../components/Modal';

const API_URL = 'http://localhost:5000';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [showPerformanceModal, setShowPerformanceModal] = useState(false);

  const [editingStudent, setEditingStudent] = useState(null);

  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    date_naissance: '',
    id_classe: ''
  });

  const [performanceData, setPerformanceData] = useState({
    id_etudiant: '',
    taux_absence: '',
    taux_retard: '',
    taux_devoir: '',
    taux_participation: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [studentsRes, classesRes] = await Promise.all([
        axios.get(`${API_URL}/etudiant`),
        axios.get(`${API_URL}/classes`)
      ]);

      setStudents(studentsRes.data);
      setClasses(classesRes.data);
      setLoading(false);

    } catch (error) {
      console.error('Erreur:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingStudent) {
        await axios.put(
          `${API_URL}/etudiant/${editingStudent.id_etudiant}`,
          formData
        );
      } else {
        await axios.post(`${API_URL}/etudiant`, formData);
      }

      fetchData();
      handleCloseModal();

    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr ?')) {
      try {
        await axios.delete(`${API_URL}/etudiant/${id}`);
        fetchData();

      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);

    setFormData({
      nom: student.nom,
      prenom: student.prenom,
      email: student.email,
      date_naissance: student.date_naissance,
      id_classe: student.id_classe
    });

    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingStudent(null);

    setFormData({
      nom: '',
      prenom: '',
      email: '',
      date_naissance: '',
      id_classe: ''
    });
  };

  // -------- PERFORMANCE --------

  const handlePerformance = (student) => {
    setPerformanceData({
      id_etudiant: student.id_etudiant,
      taux_absence: '',
      taux_retard: '',
      taux_devoir: '',
      taux_participation: ''
    });

    setShowPerformanceModal(true);
  };

  const handlePerformanceSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        `${API_URL}/performance`,
        performanceData
      );

      alert("Performance enregistrée");
      setShowPerformanceModal(false);

    } catch (error) {
      console.error(error);
    }
  };

  const filteredStudents = students.filter(student =>
    `${student.nom} ${student.prenom}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) ||
    student.email
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="text-center py-8">Chargement...</div>;
  }

  return (
    <div>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Étudiants
          </h1>

          <p className="text-gray-500 mt-1">
            Gestion des étudiants inscrits
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-[#50b3a4] text-white px-4 py-2 rounded-lg flex items-center hover:bg-linear-to-b from-[#38B8B5] via-[#3CA5C7] to-[#4C7EF5] transition-colors"
        >
          <Plus className="w-5 h-5 mr-2" />
          Ajouter un étudiant
        </button>
      </div>


      <div className="bg-white rounded-xl shadow-sm border border-gray-100">

        <div className="p-4 border-b border-gray-100">
          <div className="relative">

            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />

            <input
              type="text"
              placeholder="Rechercher un étudiant..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

          </div>
        </div>


        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-50">

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Nom
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Prénom
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Email
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Classe
                </th>

                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                  Actions
                </th>

              </tr>
            </thead>


            <tbody className="divide-y divide-gray-100">

              {filteredStudents.map((student) => {
                const classe = classes.find(
                  c => c.id_classe === student.id_classe
                );

                return (
                  <tr
                    key={student.id_etudiant}
                    className="hover:bg-gray-50"
                  >

                    <td className="px-6 py-4">
                      {student.nom}
                    </td>

                    <td className="px-6 py-4">
                      {student.prenom}
                    </td>

                    <td className="px-6 py-4">
                      {student.email}
                    </td>

                    <td className="px-6 py-4">
                      {classe?.nom_classe || 'Non assigné'}
                    </td>

                    <td className="px-6 py-4 flex gap-4">

                      <button
                        onClick={() => handleEdit(student)}
                        className="text-indigo-600 hover:text-indigo-900"
                      >
                        <Edit className="w-5 h-5" />
                      </button>

                      <button
                        onClick={() => handlePerformance(student)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Activity className="w-5 h-5" />
                      </button>

                      <button
                        onClick={() => handleDelete(student.id_etudiant)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>

                    </td>

                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      </div>


      {/* MODAL ETUDIANT */}

      <Modal
        isOpen={showModal}
        onClose={handleCloseModal}
        title={
          editingStudent
            ? "Modifier l'étudiant"
            : "Ajouter un étudiant"
        }
      >

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block mb-1">Nom</label>

            <input
              type="text"
              value={formData.nom}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nom: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>


          <div>
            <label className="block mb-1">Prénom</label>

            <input
              type="text"
              value={formData.prenom}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  prenom: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>


          <div>
            <label className="block mb-1">Email</label>

            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>


          <div>
            <label className="block mb-1">Date naissance</label>

            <input
              type="date"
              value={formData.date_naissance}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  date_naissance: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>


          <div>
            <label className="block mb-1">Classe</label>

            <select
              value={formData.id_classe}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  id_classe: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
            >

              <option value="">
                Sélectionner une classe
              </option>

              {classes.map(classe => (
                <option
                  key={classe.id_classe}
                  value={classe.id_classe}
                >
                  {classe.nom_classe} - {classe.niveau}
                </option>
              ))}

            </select>
          </div>


          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={handleCloseModal}
              className="px-4 py-2 border rounded-lg"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              {editingStudent ? "Modifier" : "Ajouter"}
            </button>

          </div>

        </form>

      </Modal>


      {/* MODAL PERFORMANCE */}

      <Modal
        isOpen={showPerformanceModal}
        onClose={() => setShowPerformanceModal(false)}
        title="Performance académique"
      >

        <form
          onSubmit={handlePerformanceSubmit}
          className="space-y-4"
        >

          <div>
            <label>Taux d'absence (%)</label>

            <input
              type="number"
              value={performanceData.taux_absence}
              onChange={(e) =>
                setPerformanceData({
                  ...performanceData,
                  taux_absence: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>


          <div>
            <label>Taux retard (%)</label>

            <input
              type="number"
              value={performanceData.taux_retard}
              onChange={(e) =>
                setPerformanceData({
                  ...performanceData,
                  taux_retard: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>


          <div>
            <label>Devoirs réalisés (%)</label>

            <input
              type="number"
              value={performanceData.taux_devoir}
              onChange={(e) =>
                setPerformanceData({
                  ...performanceData,
                  taux_devoir: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>


          <div>
            <label>Participation (%)</label>

            <input
              type="number"
              value={performanceData.taux_participation}
              onChange={(e) =>
                setPerformanceData({
                  ...performanceData,
                  taux_participation: e.target.value
                })
              }
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>


          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg"
          >
            Enregistrer performance
          </button>

        </form>

      </Modal>

    </div>
  );
};

export default Students;