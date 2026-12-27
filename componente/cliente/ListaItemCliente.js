
const ListaItemCliente = ({
    id,
    nome,
    email,
    excluirClick,
    alterarClick,
}) => {
    return (
        <tr>
            <td>{ id}</td>
            <td>{ nome}</td>
            <td>{ email}</td>
            <td>
                <button 
                className="btnExcluir"
                onClick={excluirClick}
                title="Excluir"
                >
               X
                </button>
            </td>

                   <td>
                <button 
                className="btnAlterar"
                onClick={alterarClick}
                title="Alterar"
                >
                --
                </button>
            </td>
            
        </tr>
    );
};
export default ListaItemCliente;