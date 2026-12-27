import { useEffect, useState } from "react";
import { inAxios } from "../../ConfigAxios";
import { useNavigate } from "react-router-dom";
import ListaItens from "./ListaItens";

const ListaItem = () => {
    const [itemPedidos, setItemPedidos] = useState([]);
    const navigate = useNavigate();
    useEffect(() => {
        carregarItemPedido();
    })
    async function carregarItemPedido() {
        try {
            const response = await inAxios.get("item?listar");
            if (Array.isArray(response.data)) {
                setItemPedidos(response.data);
            } else {
                alert("Api não retornou uma lista de item pedido");
            }
        } catch (error) {
            alert("Erro ao carregar item pedido");
        }
    };

    async function excluir(id) {
        const confirma = window.confirm(
            "Confirma a exclusão do item"
        );
        if (!confirma) return;

        try {
            const response = await inAxios.delete(`item/${id}`);
            alert(response.data.message);
            carregarItemPedido();
        } catch (error) {
            alert("Erro ao excluir item do pedido");
        }
    };
    function buscarItem(id) {
        navigate(`/buscarItem/${id}`);
    }

    return (
        <div className="container">
            <h1>Lista de Itens do Pedido</h1>
            <table border="1" className="table">
                <thead>
                    <tr>
                        <th>Id :</th>
                        <th>Produto:</th>
                        <th>Pedido :</th>
                        <th>Ações :</th>
                        <th>Ações:</th>
                    </tr>
                </thead>
                <tbody>
                    {itemPedidos.map((itemPedido)=>(
                     <ListaItens
                     key={itemPedido.id}
                     id={itemPedido.id}
                     produto_id={itemPedido.produto_id}
                     pedido_id={itemPedido.pedido_id}
                     excluirClick={()=>itemPedido.id}
                     alterarClick={()=>buscarItem.id}/>   
                    ))}
                </tbody>
            </table>

        </div>
    );

};
export default ListaItem;