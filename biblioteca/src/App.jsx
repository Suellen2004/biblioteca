import { useState, useEffect } from "react";
import FormularioEmprestimo from "./pages/FormularioEmprestimo";
import ListaEmprestimos from "./pages/ListaEmprestimos";
import Modal from "./components/Modal";
import "./Style/App.css";

function App() {
  const [emprestimos, setEmprestimos] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);

  // Carrega os dados do localStorage ao abrir o site
  useEffect(() => {
    const emprestimosSalvos = localStorage.getItem("emprestimos");
    if (emprestimosSalvos) {
      setEmprestimos(JSON.parse(emprestimosSalvos));
    }
  }, []);

  // Salva no localStorage sempre que a lista mudar
  useEffect(() => {
    localStorage.setItem("emprestimos", JSON.stringify(emprestimos));
  }, [emprestimos]);

  // Adiciona novo empréstimo
  const adicionarEmprestimo = (novoEmprestimo) => {
    setEmprestimos([...emprestimos, novoEmprestimo]);
  };

  return (
    <div className="container">
      <h1>Sistema de Empréstimo de Livros</h1>

      <button onClick={() => setModalAberto(true)}>
        Abrir Sistema
      </button>

      <Modal isOpen={modalAberto} onClose={() => setModalAberto(false)}>
        <FormularioEmprestimo onAdicionar={adicionarEmprestimo} />
        <ListaEmprestimos emprestimos={emprestimos} />
      </Modal>
    </div>
  );
}

export default App;