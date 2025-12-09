import React, { useState, useEffect } from 'react';
import { getAllGames, createGame, updateGame, deleteGame } from '../services/gameService';
import { GAME_CATEGORIES, PLATFORMS } from '../utils/constants';

const GameList = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingGame, setEditingGame] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    categoria: '',
    plataforma: '',
    desarrollador: '',
    fechaLanzamiento: '',
  });

  useEffect(() => {
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      setLoading(true);
      const data = await getAllGames();
      setGames(data);
    } catch (err) {
      setError(err.message || 'Error al cargar videojuegos');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingGame) {
        await updateGame(editingGame.id, formData);
      } else {
        await createGame(formData);
      }
      await fetchGames();
      handleCloseModal();
    } catch (err) {
      setError(err.message || 'Error al guardar videojuego');
    }
  };

  const handleEdit = (game) => {
    setEditingGame(game);
    setFormData({
      nombre: game.nombre,
      descripcion: game.descripcion || '',
      precio: game.precio,
      stock: game.stock,
      categoria: game.categoria,
      plataforma: game.plataforma,
      desarrollador: game.desarrollador || '',
      fechaLanzamiento: game.fechaLanzamiento || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este videojuego?')) {
      try {
        await deleteGame(id);
        await fetchGames();
      } catch (err) {
        setError(err.message || 'Error al eliminar videojuego');
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingGame(null);
    setFormData({
      nombre: '',
      descripcion: '',
      precio: '',
      stock: '',
      categoria: '',
      plataforma: '',
      desarrollador: '',
      fechaLanzamiento: '',
    });
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  return (
    <div className="game-list-container">
      <div className="game-list-header">
        <h1>Gestión de Videojuegos</h1>
        <button onClick={() => setShowModal(true)} className="add-button">
          + Nuevo Videojuego
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="games-table-container">
        <table className="games-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Plataforma</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {games.map((game) => (
              <tr key={game.id}>
                <td>{game.id}</td>
                <td>{game.nombre}</td>
                <td>{game.categoria}</td>
                <td>{game.plataforma}</td>
                <td>${game.precio}</td>
                <td>{game.stock}</td>
                <td>
                  <button onClick={() => handleEdit(game)} className="edit-btn">
                    Editar
                  </button>
                  <button onClick={() => handleDelete(game.id)} className="delete-btn">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{editingGame ? 'Editar Videojuego' : 'Nuevo Videojuego'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Precio *</label>
                  <input
                    type="number"
                    name="precio"
                    value={formData.precio}
                    onChange={handleInputChange}
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Stock *</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Categoría *</label>
                  <select
                    name="categoria"
                    value={formData.categoria}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccionar</option>
                    {Object.entries(GAME_CATEGORIES).map(([key, value]) => (
                      <option key={key} value={key}>{value}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Plataforma *</label>
                  <select
                    name="plataforma"
                    value={formData.plataforma}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Seleccionar</option>
                    {Object.entries(PLATFORMS).map(([key, value]) => (
                      <option key={key} value={key}>{value}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Desarrollador</label>
                <input
                  type="text"
                  name="desarrollador"
                  value={formData.desarrollador}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Fecha de Lanzamiento</label>
                <input
                  type="date"
                  name="fechaLanzamiento"
                  value={formData.fechaLanzamiento}
                  onChange={handleInputChange}
                />
              </div>

              <div className="modal-actions">
                <button type="button" onClick={handleCloseModal} className="cancel-btn">
                  Cancelar
                </button>
                <button type="submit" className="save-btn">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameList;
