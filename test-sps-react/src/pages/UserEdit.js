import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Layout from "../components/Layout";
import UserService from "../services/UserService";

function UserEdit() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "user",
    password: "", // Opcional na edição
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await UserService.get(userId);
        if (user) {
          setFormData({
            name: user.name,
            email: user.email,
            type: user.type,
            password: "",
          });
        } else {
          toast.error("Usuário não encontrado.");
          navigate("/users");
        }
      } catch (err) {
        toast.error("Erro ao carregar dados do usuário.");
        navigate("/users");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [userId, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.type) {
      toast.error("Por favor, preencha nome, e-mail e tipo.");
      return;
    }

    try {
      setIsSubmitting(true);
      
      const pData = { ...formData };
      if (!pData.password) {
        delete pData.password;
      }

      await UserService.update(userId, pData);
      toast.success("Dados devidamente atualizados!");
      navigate("/users");
    } catch (err) {
      toast.error(err.response?.data?.error || "Ocorreu um erro ao atualizar.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="page-header">
        <div>
          <h1 className="page-title">Editar Usuário</h1>
          <p className="page-subtitle">Atualize os dados e acessos deste membro</p>
        </div>
        <Link to="/users" className="btn btn-ghost">
          Voltar
        </Link>
      </div>

      <div className="card" style={{ maxWidth: "600px" }}>
        {isLoading ? (
          <div className="spinner-wrapper">
            <div className="spinner"></div>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label className="form-label">Nome Completo</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label className="form-label">E-mail</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Tipo de Permissão</label>
              <select
                name="type"
                className="form-control"
                value={formData.type}
                onChange={handleChange}
                disabled={isSubmitting}
              >
                <option value="user">Usuário Comum</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Nova Senha (Opcional)</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  className="form-control"
                  placeholder="Deixe em branco para manter a atual"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex="-1"
                >
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
                  )}
                </button>
              </div>
            </div>

            <div className="form-actions" style={{ marginTop: "32px" }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Salvando..." : "Salvar Alterações"}
              </button>
            </div>
          </form>
        )}
      </div>
    </Layout>
  );
}

export default UserEdit;
