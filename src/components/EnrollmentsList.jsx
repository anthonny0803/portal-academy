import { useState } from 'react';
import SubjectGrades from './SubjectGrades';

export default function EnrollmentsList({ studentData, onBack, onLogout, showBack }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getStatusColor = (status) => {
    const colors = {
      activo: 'text-success',
      completado: 'text-primary',
      retirado: 'text-danger',
      transferido: 'text-warning',
      promovido: 'text-primary',
    };
    return colors[status] || 'text-gray-400';
  };

  return (
    <div className="space-y-4">
      {/* Header estudiante */}
      <div className="text-center pb-4 border-b border-dark-600">
        <p className="text-white font-medium text-lg">
          {studentData.student.name}
        </p>
        <p className="text-gray-400 text-sm">
          {studentData.student.code}
        </p>
        <span className={`text-sm ${studentData.student.is_active ? 'text-success' : 'text-warning'}`}>
          {studentData.student.situation}
        </span>
      </div>

      {/* Lista de inscripciones */}
      {studentData.enrollments.length === 0 ? (
        <p className="text-gray-400 text-center py-4">
          No hay inscripciones registradas
        </p>
      ) : (
        <div className="space-y-3">
          {studentData.enrollments.map((enrollment, index) => (
            <div
              key={index}
              className="bg-dark-700 border border-dark-500 rounded-lg overflow-hidden"
            >
              {/* Header de inscripción (clickeable) */}
              <div
                onClick={() => toggleExpand(index)}
                className="p-4 cursor-pointer hover:bg-dark-600 transition-colors"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-medium">
                      📚 {enrollment.academic_period}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {enrollment.section}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm ${getStatusColor(enrollment.status)}`}>
                      {enrollment.status}
                    </span>
                    <p className="text-gray-500 text-lg">
                      {expandedIndex === index ? '▼' : '▶'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contenido expandido */}
              {expandedIndex === index && (
                <div className="border-t border-dark-500 p-4 space-y-4">
                  {enrollment.subjects.length === 0 ? (
                    <p className="text-gray-400 text-sm text-center">
                      Sin asignaturas configuradas
                    </p>
                  ) : (
                    enrollment.subjects.map((subject, subIndex) => (
                      <SubjectGrades key={subIndex} subject={subject} />
                    ))
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Botones */}
      <div className="flex gap-2 pt-4">
        {showBack && (
          <button
            onClick={onBack}
            className="flex-1 py-2 hover:text-white text-primary cursor-pointer"
          >
            ← Volver
          </button>
        )}
        <button
          onClick={onLogout}
          className="flex-1 py-2 text-gray-400 hover:text-danger transition-colors cursor-pointer"
        >
          🚪 Salir
        </button>
      </div>
    </div>
  );
}