import { useState } from "react";

function Home() {
  return <h3>💔 Página inicial</h3>;
}

function Perfil() {
  return <h3>😎 Perfil do Usuário</h3>;
}

function Configuracoes() {
  return <h3>👀 Configurações</h3>;
}

export default function Exemplo02() {
  const [pagina, setPagina] = useState("home");

  const renderizarPagina = () => {
    switch (pagina) {
      case "home":
        return <Home />;

      case "perfil":
        return <Perfil />;

      case "config":
        return <Configuracoes />;

      default:
        return <h3>Página não encontrada</h3>;
    }
  };

  return (
    <div>
      <h2>Exemplo 02</h2>

      <nav style={{ marginBottom: "10px" }}>
        <button onClick={() => setPagina("home")}>Home</button>
        <button onClick={() => setPagina("perfil")}>Perfil</button>
        <button onClick={() => setPagina("config")}>Configurações</button>
      </nav>

      <div style={{ border: "1px solid", padding: "10px" }}>
        {renderizarPagina()}
      </div>
    </div>
  );
}
