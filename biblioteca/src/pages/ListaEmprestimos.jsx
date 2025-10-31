function ListaEmprestimos({ emprestimos }) {
  return (
    <div className="lista">
      <h2> Empréstimos Registrados</h2>
      {emprestimos.length === 0 ? (
        <p>Nenhum empréstimo registrado ainda.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Livro</th>
              <th>Pessoa</th>
              <th>Conta</th>
              <th>Data de Aluguel</th>
              <th>Data de Devolução</th>
            </tr>
          </thead>
          <tbody>
            {emprestimos.map((e) => (
              <tr key={e.id}>
                <td>{e.livro}</td>
                <td>{e.pessoa}</td>
                <td>{e.conta}</td>
                <td>{e.dataAluguel}</td>
                <td>{e.dataDevolucao}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ListaEmprestimos;
