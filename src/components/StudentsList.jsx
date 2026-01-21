export default function StudentsList({ students, representativeName, onSelectStudent, onLogout }) {
  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center pb-4 border-b border-dark-600">
        <p className="text-gray-500 text-sm">Representante</p>
        <p className="text-white font-medium">{representativeName}</p>
      </div>

      {/* Título */}
      <p className="text-gray-400 text-sm">Selecciona un estudiante:</p>

      {/* Lista */}
      <div className="space-y-3">
        {students.map((studentData, index) => (
          <div
            key={index}
            onClick={() => onSelectStudent(studentData)}
            className="p-4 bg-dark-700 hover:bg-dark-600 border border-dark-500 
                       rounded-lg cursor-pointer transition-colors"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white font-medium">
                  {studentData.student.name}
                </p>
                <p className="text-gray-400 text-sm">
                  Código: {studentData.student.code}
                </p>
                {studentData.student.relationship_type && (
                  <p className="text-primary text-sm">
                    {studentData.student.relationship_type}
                  </p>
                )}
                <p className="text-sm mt-1">
                  <span className={`${studentData.student.is_active ? 'text-success' : 'text-warning'}`}>
                    {studentData.student.situation}
                    {studentData.student.is_active ? ' ✔' : ' ⏸'}
                  </span>
                </p>
              </div>
              <span className="text-primary text-sm">Ver →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Botón salir */}
      <button
        onClick={onLogout}
        className="w-full py-2 text-gray-400 hover:text-danger transition-colors cursor-pointer"
      >
        🚪 Salir
      </button>
    </div>
  );
}