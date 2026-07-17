import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, 
  BookOpen, 
  UserCircle, 
  GraduationCap,
  TrendingUp,
  TrendingDown,
  Award,
  Calendar
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import StudentPrediction from '../components/StudentPrediction';

const API_URL = 'http://localhost:5000';

const Dashboard = () => {
  const [stats, setStats] = useState({
    students: 0,
    teachers: 0,
    subjects: 0,
    classes: 0,
    totalNotes: 0,
    avgGeneral: 0
  });
  const [recentGrades, setRecentGrades] = useState([]);
  const [classDistribution, setClassDistribution] = useState([]);
  const [studentPredictions, setStudentPredictions] = useState([]);
  const [topStudents, setTopStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState([]);
  const [notes, setNotes] = useState([]);
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [studentsRes, teachersRes, subjectsRes, classesRes, gradesRes] = await Promise.all([
        axios.get(`${API_URL}/etudiant`),
        axios.get(`${API_URL}/enseignants`),
        axios.get(`${API_URL}/matieres`),
        axios.get(`${API_URL}/classes`),
        axios.get(`${API_URL}/notes`)
      ]);

      const studentsData = studentsRes.data;
      const notesData = gradesRes.data;
      const classesData = classesRes.data;

      setStudents(studentsData);
      setNotes(notesData);
      setClasses(classesData);

      // Statistiques générales
      const avgGeneral = notesData.length > 0 
        ? notesData.reduce((sum, n) => sum + parseFloat(n.note), 0) / notesData.length 
        : 0;

      setStats({
        students: studentsData.length,
        teachers: teachersRes.data.length,
        subjects: subjectsRes.data.length,
        classes: classesData.length,
        totalNotes: notesData.length,
        avgGeneral: avgGeneral
      });

      // Distribution des classes
      const distribution = classesData.map(classe => {
        const count = studentsData.filter(s => s.id_classe === classe.id_classe).length;
        return {
          name: classe.nom_classe,
          value: count
        };
      });
      setClassDistribution(distribution.filter(d => d.value > 0));

      // Évolution des notes (dernières notes par date)
      const gradesByDate = notesData.reduce((acc, grade) => {
        const date = new Date(grade.date_note).toLocaleDateString('fr-FR');
        if (!acc[date]) acc[date] = { date, sum: 0, count: 0 };
        acc[date].sum += parseFloat(grade.note);
        acc[date].count++;
        return acc;
      }, {});

      const chartData = Object.entries(gradesByDate)
        .map(([date, data]) => ({
          date,
          moyenne: (data.sum / data.count).toFixed(2)
        }))
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(-15);

      setRecentGrades(chartData);

      // Top étudiants (meilleures moyennes)
      const studentAverages = studentsData.map(student => {
        const studentNotes = notesData.filter(n => n.id_etudiant === student.id_etudiant);
        const avg = studentNotes.length > 0 
          ? studentNotes.reduce((sum, n) => sum + parseFloat(n.note), 0) / studentNotes.length 
          : 0;
        return {
          ...student,
          moyenne: avg,
          notesCount: studentNotes.length
        };
      });

      const top = studentAverages
        .filter(s => s.notesCount > 0)
        .sort((a, b) => b.moyenne - a.moyenne)
        .slice(0, 5);

      setTopStudents(top);

      // Prédictions pour les 3 meilleurs étudiants
      const predictions = await Promise.all(
        top.slice(0, 3).map(async (student) => {
          try {
            const res = await axios.get(`${API_URL}/prediction/${student.id_etudiant}`);
            return {
              student: student,
              ...res.data
            };
          } catch (error) {
            return null;
          }
        })
      );

      setStudentPredictions(predictions.filter(p => p !== null));

      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error);
      setLoading(false);
    }
  };

  const StatCard = ({ icon: Icon, label, value, color, subtitle }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{label}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble du système de gestion des notes</p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={Users} 
          label="Étudiants" 
          value={stats.students}
          color="bg-blue-400"
          subtitle={`${stats.totalNotes} notes enregistrées`}
        />
        <StatCard 
          icon={UserCircle} 
          label="Enseignants" 
          value={stats.teachers}
          color="bg-green-400"
        />
        <StatCard 
          icon={BookOpen} 
          label="Matières" 
          value={stats.subjects}
          color="bg-purple-400"
        />
        <StatCard 
          icon={GraduationCap} 
          label="Classes" 
          value={stats.classes}
          color="bg-orange-400"
          subtitle={`Moyenne générale: ${stats.avgGeneral.toFixed(2)}/20`}
        />
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Évolution des notes</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={recentGrades}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 20]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="moyenne" stroke="#6366f1" name="Moyenne" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribution des classes</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={classDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {classDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top étudiants */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Meilleurs étudiants</h3>
            <p className="text-sm text-gray-500 mt-1">Classement par moyenne générale</p>
          </div>
          <Award className="w-6 h-6 text-yellow-500" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {topStudents.map((student, index) => (
            <div key={student.id_etudiant} className="bg-gray-50 rounded-lg p-4 text-center">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-lg font-bold text-indigo-600">{index + 1}</span>
              </div>
              <p className="font-medium text-gray-900">{student.prenom} {student.nom}</p>
              <p className="text-sm text-gray-500">{student.notesCount} notes</p>
              <p className={`text-xl font-bold ${
                student.moyenne >= 14 ? 'text-green-600' :
                student.moyenne >= 10 ? 'text-yellow-600' :
                'text-red-600'
              }`}>
                {student.moyenne.toFixed(2)}/20
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Prédictions avec méthode d'Euler */}
      {studentPredictions.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Prédictions des notes</h3>
              <p className="text-sm text-gray-500 mt-1">Basé sur la méthode d'Euler pour les meilleurs étudiants</p>
            </div>
            <div className="flex items-center space-x-2 bg-indigo-50 px-3 py-1 rounded-lg">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-600">Prédictions sur 6 semaines</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentPredictions.map((pred, index) => (
              <StudentPrediction key={index} data={pred} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;