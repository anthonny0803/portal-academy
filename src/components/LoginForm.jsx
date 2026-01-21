import { useState } from 'react';

export default function LoginForm({ onSuccess, isLoading, error }) {
  const [userType, setUserType] = useState('student');
  const [documentId, setDocumentId] = useState('');
  const [birthDate, setBirthDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSuccess(userType, documentId, birthDate);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Selector tipo usuario */}
      <div className="flex justify-center gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="userType"
            value="student"
            checked={userType === 'student'}
            onChange={(e) => setUserType(e.target.value)}
            className="w-4 h-4 accent-primary"
          />
          <span className="text-gray-300">Estudiante</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="userType"
            value="representative"
            checked={userType === 'representative'}
            onChange={(e) => setUserType(e.target.value)}
            className="w-4 h-4 accent-primary"
          />
          <span className="text-gray-300">Representante</span>
        </label>
      </div>

      {/* Documento */}
      <div>
        <label className="block text-sm text-gray-400 mb-2">
          Documento de Identidad
        </label>
        <input
          type="text"
          value={documentId}
          onChange={(e) => setDocumentId(e.target.value.toUpperCase())}
          placeholder="Ej: 12345678A"
          required
          className="w-full px-4 py-3 bg-dark-700 border border-dark-500 rounded-lg 
                     text-white placeholder-gray-500 focus:outline-none focus:border-primary"
        />
      </div>

      {/* Fecha de nacimiento */}
      <div>
        <label className="block text-sm text-gray-400 mb-2">
          Fecha de Nacimiento
        </label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          required
          className="w-full px-4 py-3 bg-dark-700 border border-dark-500 rounded-lg 
                     text-white focus:outline-none focus:border-primary"
        />
      </div>

      {/* Error */}
      {error && (
        <div className="p-3 bg-danger/20 border border-danger/50 rounded-lg text-danger text-sm text-center">
          {error}
        </div>
      )}

      {/* Botón */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3 bg-primary hover:bg-primary-hover disabled:opacity-50 
                   rounded-lg text-white font-medium transition-colors cursor-pointer"
      >
        {isLoading ? 'Consultando...' : '🔍 Consultar'}
      </button>
    </form>
  );
}