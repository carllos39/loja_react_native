
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { inAxios } from "../../ConfigAxios";

const ListaPedido = () => {

    const [pedidos, setPedidos] = useState([]);
    const [itens, setItens] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        carregarPedido();
        carregarItens();
    }, []);

    // Carregar pedidos
    async function carregarPedido() {
        try {
            const response = await inAxios.get("pedido?listar");

            console.log("Lista de pedidos:", response.data);

            if (Array.isArray(response.data)) {
                setPedidos(response.data);
            } else {
                setPedidos([]);
                alert("A API não retornou uma lista de pedidos!");
            }

        } catch (error) {
            console.error("Erro ao carregar pedidos:", error);
            alert("Erro ao carregar pedidos!");
        }
    }

    // Carregar itens
    async function carregarItens() {
        try {
            const response = await inAxios.get("item?listar");

            console.log("Lista de itens:", response.data);

            if (Array.isArray(response.data)) {
                setItens(response.data);
            } else {
                setItens([]);
            }

        } catch (error) {
            console.error("Erro ao carregar itens:", error);
            alert("Erro ao carregar itens!");
        }
    }

    // Excluir pedido
    async function excluir(id) {
        if (!window.confirm("Deseja realmente excluir este pedido?")) {
            return;
        }

        try {
            const response = await inAxios.delete(`pedido/${id}`);

            alert(response.data.message || "Pedido excluído com sucesso!");

            carregarPedido();
            carregarItens();

        } catch (error) {
            console.error("Erro ao excluir:", error);
            alert("Erro ao excluir pedido!");
        }
    }

    // Alterar pedido
    function buscarPedido(id) {
        navigate(`/alterarPedido/${id}`);
    }

    // Formatar moeda
    function formatarValor(valor) {
        return Number(valor || 0).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    // Obter nome do cliente
    function nomeCliente(pedido) {
        return pedido.cliente?.nome ||
               pedido.cliente_nome ||
               pedido.nomeCliente ||
               "Cliente não informado";
    }

    return (
        <div className="container">

            <h1>Lista de Pedidos</h1>

            <table className="table" border="1">

                <thead>
                    <tr>
                        <th>Id</th>
                         <th>Total</th>
                        <th>Cliente</th>
                        <th>Excluir</th>
                        <th>Alterar</th>
                    </tr>
                </thead>

                <tbody>

                    {pedidos.length > 0 ? (

                        pedidos.map(pedido => (

                            <tr key={pedido.id}>

                                <td>{pedido.id}</td>

                                <td>{formatarValor(pedido.total)}</td>

                                <td>{pedido.cliente.nome}</td>


                                <td>
                                    <button
                                        className="btnExcluir"
                                        onClick={() => excluir(pedido.id)}
                                        title="Excluir"
                                    >
                                        X
                                    </button>
                                </td>

                                <td>
                                    <button
                                        className="btnAlterar"
                                        onClick={() => buscarPedido(pedido.id)}
                                        title="Alterar"
                                    >
                                        Alterar
                                    </button>
                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>
                            <td colSpan="5">
                                Nenhum pedido cadastrado!
                            </td>
                        </tr>

                    )}

                </tbody>

            </table>

            <h2>Lista de Itens do Pedido</h2>

            <table className="table" border="1">

                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Pedido</th>
                        <th>Produto</th>
                        <th>Quantidade</th>
                        <th>Valor</th>
                        
                    </tr>
                </thead>

                <tbody>

                    {itens.length > 0 ? (

                        itens.map(item => (

                            <tr key={item.id}>

                                <td>{item.id}</td>

                                <td>{item.pedido.cliente.nome}</td>

                                <td>
                                    {item.produto?.nome ||
                                     item.produto?.descricao ||
                                     item.produto_descricao ||
                                     "Produto não informado"}
                                </td>

                                <td>{item.quantidade}</td>

                                <td>{formatarValor(item.valor)}</td>

                            

                            </tr>

                        ))

                    ) : (

                        <tr>
                            <td colSpan="6">
                                Nenhum item cadastrado!
                            </td>
                        </tr>

                    )}

                </tbody>

            </table>

        </div>
    );
};

export default ListaPedido;
