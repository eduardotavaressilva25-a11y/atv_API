import React, { useState } from 'react';

export default function CadastroLivro() {
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    ano: '',
    genero: ''
  });

  const [status, setStatus] = useState({ type: null, message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    // Tratamento dos dados para enviar exatamente o que o index1.js espera
    const payload = {
      titulo: formData.titulo,
      autor: formData.autor,
      ano: Number(formData.ano), // Garantindo que o ano vá como tipo Number
      genero: formData.genero
    };

    try {
      const response = await fetch('http://localhost:3000/livros/criar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        // Captura a mensagem exata configurada no seu backend: data.erro
        throw new Error(data.erro || 'Erro ao processar requisição.');
      }

      setStatus({ 
        type: 'success', 
        message: `Livro "${data.titulo}" cadastrado com sucesso (ID: ${data.id})!` 
      });
      
      // Limpa o formulário após o sucesso
      setFormData({ titulo: '', autor: '', ano: '', genero: '' });

    } catch (error) {
      setStatus({ type: 'error', message: error.message || 'Falha ao conectar com o servidor.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Cadastrar Novo Livro</h2>
      
      {status.type && (
        <div className={`p-3 mb-4 rounded text-sm font-medium ${
          status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
        }`}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Título do Livro</label>
          <input type="text" name="titulo" value={formData.titulo} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Autor</label>
          <input type="text" name="autor" value={formData.autor} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Ano de Lançamento</label>
            <input type="number" name="ano" value={formData.ano} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Gênero</label>
            <input type="text" name="genero" value={formData.genero} onChange={handleChange} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border focus:ring-blue-500 focus:border-blue-500" />
          </div>
        </div>

        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-2 rounded-md font-semibold hover:bg-blue-700 transition disabled:bg-gray-400">
          {loading ? 'Salvando...' : 'Cadastrar Livro'}
        </button>
      </form>
    </div>
  );
}