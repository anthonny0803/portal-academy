import { useState } from 'react';

export default function SubjectGrades({ subject }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasEvaluations = subject.evaluations && subject.evaluations.length > 0;
  const hasAnyGrades = hasEvaluations && subject.evaluations.some(e => e.grade !== null);

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden border border-gray-700">
      {/* Header (accordion toggle) */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-4 cursor-pointer hover:bg-gray-750 transition-colors"
      >
        <div className="flex items-center gap-3">
          {/* Subject Avatar */}
          <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg flex-shrink-0">
            {subject.name.substring(0, 2).toUpperCase()}
          </div>
          
          {/* Subject Info - flexible width with truncation */}
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold truncate">{subject.name}</p>
            <p className="text-gray-500 text-xs flex items-center gap-1 truncate">
              <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span className="truncate">{subject.teacher}</span>
            </p>
          </div>

          {/* Average Badge - fixed width, won't shrink */}
          {subject.weighted_average !== null && (
            <div className="flex-shrink-0">
              <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-bold ${subject.is_passing 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'}`}
              >
                {subject.weighted_average}
              </span>
            </div>
          )}
          
          {/* Expand Icon - fixed width, won't shrink */}
          <svg 
            className={`w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`} 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="border-t border-gray-700 p-4">
          {!hasEvaluations ? (
            <div className="text-center py-4">
              <svg className="w-8 h-8 text-gray-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="text-gray-500 text-sm">Sin evaluaciones configuradas</p>
            </div>
          ) : !hasAnyGrades ? (
            <div className="text-center py-4">
              <svg className="w-8 h-8 text-gray-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-500 text-sm">Sin calificaciones registradas</p>
            </div>
          ) : (
            <div className="space-y-2">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-2 text-xs text-gray-500 font-medium pb-2 border-b border-gray-700">
                <div className="col-span-6">Evaluación</div>
                <div className="col-span-3 text-center">Peso</div>
                <div className="col-span-3 text-right">Nota</div>
              </div>

              {/* Evaluations */}
              {subject.evaluations.map((evaluation, index) => (
                <div 
                  key={index} 
                  className="grid grid-cols-12 gap-2 py-2 border-b border-gray-700/50 last:border-0"
                >
                  <div className="col-span-6 text-gray-300 text-sm truncate">
                    {evaluation.name}
                  </div>
                  <div className="col-span-3 text-center">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-500/20 text-amber-400">
                      {evaluation.weight}%
                    </span>
                  </div>
                  <div className="col-span-3 text-right">
                    {evaluation.grade !== null ? (
                      <span className="text-white font-semibold">{evaluation.grade}</span>
                    ) : (
                      <span className="text-gray-600">—</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Summary Row */}
              {subject.weighted_average !== null && (
                <div className="grid grid-cols-12 gap-2 pt-3 mt-2 border-t border-gray-600">
                  <div className="col-span-6 text-gray-300 font-semibold text-sm">
                    Promedio Ponderado
                  </div>
                  <div className="col-span-3 text-center">
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-700 text-gray-400">
                      100%
                    </span>
                  </div>
                  <div className="col-span-3 text-right">
                    <span className={`font-bold ${subject.is_passing ? 'text-green-400' : 'text-red-400'}`}>
                      {subject.weighted_average}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Legend */}
          {hasAnyGrades && subject.weighted_average !== null && (
            <div className="mt-4 pt-3 border-t border-gray-700 flex items-center justify-center gap-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Aprobado
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                Reprobado
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}