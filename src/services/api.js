const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const API_TOKEN = import.meta.env.VITE_API_TOKEN;

export async function fetchGrades(type, documentId, birthDate) {
  const endpoint = type === 'student' ? 'student/grades' : 'representative/grades';
  
  const params = new URLSearchParams({
    document_id: documentId,
    birth_date: birthDate,
  });

  const response = await fetch(`${API_BASE}/public/${endpoint}?${params}`, {
    headers: {
      'Accept': 'application/json',
      'Authorization': `Bearer ${API_TOKEN}`,
    },
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || 'Error al consultar');
  }

  return data.data;
}