import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Layout from "../components/Layout";
import UserService from "../services/UserService";
import { useAuth } from "../contexts/AuthContext";

function Users() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // States para o Modal de Exclusão
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const data = await UserService.list();
      setUsers(data);
    } catch (err) {
      toast.error("Erro ao carregar a lista de usuários.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleOpenDeleteModal = (user) => {
    setUserToDelete(user);
    setDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setDeleteModalOpen(false);
    setUserToDelete(null);
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;
    try {
      setIsDeleting(true);
      await UserService.delete(userToDelete.id);
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
      toast.success("Usuário excluído com sucesso!");
      handleCloseDeleteModal();
    } catch (err) {
      toast.error("Processo falhou, tente novamente mais tarde.");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredUsers = users.filter((u) => 
    u.name.toLowerCase().includes(searchText.toLowerCase()) || 
    u.email.toLowerCase().includes(searchText.toLowerCase()) || 
    u.type.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Usuários</h1>
          <p className="page-subtitle">Gerencie os colaboradores ativos do sistema</p>
        </div>
        <Link to="/users/new" className="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          Cadastrar novo
        </Link>
      </div>

      <div className="search-bar-container">
        <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input 
          type="search" 
          className="search-input" 
          placeholder="Procure por nome, e-mail ou permissão..." 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <div className="card" style={{ padding: 0 }}>
        {isLoading ? (
          <div className="spinner-wrapper">
            <div className="spinner"></div>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="empty-state">
            <svg className="empty-state-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            <div className="empty-state-text">
               Nenhum usuário correspondente encontrado.
            </div>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Usuário</th>
                  <th>Tipo</th>
                  <th style={{ width: "100px" }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <div className="user-cell">
                        <div className="avatar">
                          {u.name.substring(0, 2)}
                        </div>
                        <div className="user-cell-info">
                          <span className="user-cell-name">
                            {u.name} {u.id === currentUser.id && "(Você)"}
                          </span>
                          <span className="user-cell-email">{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${u.type === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                        {u.type}
                      </span>
                    </td>
                    <td>
                      <div className="td-actions">
                        <Link to={`/users/${u.id}`} className="btn btn-ghost btn-icon" title="Editar">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                          </svg>
                        </Link>
                        {u.id !== currentUser.id && (
                          <button
                            className="btn btn-ghost btn-icon"
                            style={{ color: "var(--color-danger)", background: "var(--color-danger-light)", borderColor: "rgba(255, 77, 109, 0.2)" }}
                            title="Excluir"
                            onClick={() => handleOpenDeleteModal(u)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              <line x1="10" y1="11" x2="10" y2="17"></line>
                              <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteModalOpen && userToDelete && (
        <div className="modal-overlay">
          <div className="modal">
            <h3 className="modal-title">Confirmar exclusão</h3>
            <p className="modal-description">
              Tem certeza de que deseja excluir o usuário <strong>{userToDelete.name}</strong>? Esta ação é permanente.
            </p>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={handleCloseDeleteModal} disabled={isDeleting}>
                Cancelar
              </button>
              <button className="btn btn-danger" onClick={handleConfirmDelete} disabled={isDeleting}>
                {isDeleting ? "Excluindo..." : "Sim, Excluir Usuário"}
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Users;
