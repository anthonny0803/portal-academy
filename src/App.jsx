import { useState } from 'react';
import { fetchGrades } from './services/api';
import LoginForm from './components/LoginForm';
import StudentsList from './components/StudentsList';
import EnrollmentsList from './components/EnrollmentsList';

function App() {
  const [state, setState] = useState('login');
  const [data, setData] = useState(null);
  const [userType, setUserType] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLogin = async (type, documentId, birthDate) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await fetchGrades(type, documentId, birthDate);
      setData(result);
      setUserType(type);
      setState(type === 'representative' ? 'students-list' : 'enrollments');
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectStudent = (studentData) => {
    setSelectedStudent(studentData);
    setState('enrollments');
  };

  const handleBackToStudents = () => {
    setSelectedStudent(null);
    setState('students-list');
  };

  const handleLogout = () => {
    setState('login');
    setData(null);
    setUserType(null);
    setSelectedStudent(null);
    setError(null);
  };

  const currentStudentData = userType === 'representative' ? selectedStudent : data;

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">
            🎓 Consulta de Calificaciones
          </h1>
          <p className="text-gray-400">
            {state === 'login' && 'Ingresa tus datos para consultar'}
            {state === 'students-list' && 'Selecciona un estudiante'}
            {state === 'enrollments' && 'Inscripciones y calificaciones'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-dark-800 rounded-xl p-6 shadow-lg">
          {state === 'login' && (
            <LoginForm 
              onSuccess={handleLogin} 
              isLoading={isLoading} 
              error={error} 
            />
          )}

          {state === 'students-list' && data && (
            <StudentsList
              students={data.students}
              representativeName={data.representative.name}
              onSelectStudent={handleSelectStudent}
              onLogout={handleLogout}
            />
          )}

          {state === 'enrollments' && currentStudentData && (
            <EnrollmentsList
              studentData={currentStudentData}
              onBack={handleBackToStudents}
              onLogout={handleLogout}
              showBack={userType === 'representative'}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;