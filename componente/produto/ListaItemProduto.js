
const ListaItemProduto = ({
    id,
    nome,
    descricao,
    valor,
    Adicionar,
    Remover
}) => {

    return (
        <tr>
            <td>{id}</td>
            <td>{nome}</td>
            <td>{descricao}</td>
            <td>R$ {Number(valor).toFixed(2)}</td>
        
            <td>
                <button type="button" onClick={Adicionar}>
                    Adicionar
                </button>

                <button type="button" onClick={Remover}>
                    Remover
                </button>
            </td>
        </tr>
    );
};

export default ListaItemProduto;
