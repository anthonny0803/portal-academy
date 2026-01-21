import { useState } from 'react';

export default function SubjectGrades({ subject }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasEvaluations = subject.evaluations && subject.evaluations.length > 0;
  const hasAnyGrades = hasEvaluations && subject.evaluations.some(e => e.grade !== null);

  return (
    <div className="bg-dark-800 rounded-lg overflow-hidden">
      {/* Header clickeable (acordeón) */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-3 cursor-pointer bg-dark-800 hover:bg-dark-600 transition-colors"
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-gray-500">
              {isExpanded ? '▼' : '▶'}
            </span>
            <div>
              <p className="text-white font-medium">{subject.name}</p>
              <p className="text-gray-500 text-xs">Prof: {subject.teacher}</p>
            </div>
          </div>
          {subject.weighted_average !== null && (
            <div className="text-right">
              <p className={`text-lg font-bold ${subject.is_passing ? 'text-success' : 'text-danger'}`}>
                {subject.weighted_average}
              </p>
              <p className="text-xs text-gray-500">promedio</p>
            </div>
          )}
        </div>
      </div>

      {/* Contenido expandible */}
      {isExpanded && (
        <div className="border-t border-dark-600 p-3">
          {!hasEvaluations ? (
            <p className="text-gray-500 text-sm text-center py-2">
              Sin evaluaciones configuradas
            </p>
          ) : !hasAnyGrades ? (
            <p className="text-gray-500 text-sm text-center py-2">
              Sin calificaciones registradas
            </p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-xs">
                  <th className="text-left py-1">Evaluación</th>
                  <th className="text-center py-1">Peso</th>
                  <th className="text-right py-1">Nota</th>
                </tr>
              </thead>
              <tbody>
                {subject.evaluations.map((evaluation, index) => (
                  <tr key={index} className="border-t border-dark-600">
                    <td className="py-2 text-gray-300">{evaluation.name}</td>
                    <td className="py-2 text-center text-gray-400">{evaluation.weight}%</td>
                    <td className="py-2 text-right">
                      {evaluation.grade !== null ? (
                        <span className="text-white font-medium">{evaluation.grade}</span>
                      ) : (
                        <span className="text-gray-500">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}