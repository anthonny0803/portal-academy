import { useState } from 'react';
import SubjectGrades from './SubjectGrades';

export default function EnrollmentsList({ studentData, onBack, onLogout, showBack }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const getStatusConfig = (status) => {
    const configs = {
      activo: { 
        color: 'bg-green-500/20 text-green-400 border-green-500/30',
        dot: 'bg-green-400',
        icon: (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        )
      },
      completado: { 
        color: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
        dot: 'bg-blue-400',
        icon: (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      },
      retirado: { 
        color: 'bg-red-500/20 text-red-400 border-red-500/30',
        dot: 'bg-red-400',
        icon: (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )
      },
      transferido: { 
        color: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
        dot: 'bg-amber-400',
        icon: (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
          </svg>
        )
      },
      promovido: { 
        color: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
        dot: 'bg-purple-400',
        icon: (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        )
      },
    };
    return configs[status] || configs.activo;
  };

  return (
    <div className="space-y-6">
      {/* Student Header */}
      <div className="text-center pb-6 border-b border-gray-700">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-amber-500/25">
          <span className="text-white font-bold text-lg">
            {studentData.student.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </span>
        </div>
        <p className="text-white font-semibold text-lg">
          {studentData.student.name}
        </p>
        <p className="text-gray-400 text-sm font-mono">
          {studentData.student.code}
        </p>
        <span className={`inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full text-xs font-medium ${studentData.student.is_active ? 'bg-green-500/20 text-green-400' : 'bg-amber-500/20 text-amber-400'}`}>
          {studentData.student.is_active ? (
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
          ) : (
            <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
          )}
          {studentData.student.situation}
        </span>
      </div>

      {/* Enrollments List */}
      {studentData.enrollments.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <p className="text-gray-400">No hay inscripciones registradas</p>
        </div>
      ) : (
        <div className="space-y-4">
          {studentData.enrollments.map((enrollment, index) => {
            const statusConfig = getStatusConfig(enrollment.status);
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={index}
                className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden"
              >
                {/* Enrollment Header (clickable) */}
                <div
                  onClick={() => toggleExpand(index)}
                  className="p-4 cursor-pointer hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-violet-500/20 rounded-lg flex items-center justify-center">
                        <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-semibold">
                          {enrollment.academic_period}
                        </p>
                        <p className="text-gray-400 text-sm">
                          {enrollment.section}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.color}`}>
                        {statusConfig.icon}
                        {enrollment.status}
                      </span>
                      <svg 
                        className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="border-t border-gray-700 p-4 space-y-3 bg-gray-900/50">
                    {enrollment.subjects.length === 0 ? (
                      <p className="text-gray-500 text-sm text-center py-4">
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
            );
          })}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        {showBack && (
          <button
            onClick={onBack}
            className="flex-1 py-3 text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Volver
          </button>
        )}
        <button
          onClick={onLogout}
          className="flex-1 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}