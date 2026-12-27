
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { inAxios } from "../../ConfigAxios";
import { useForm } from "react-hook-form";
import ListaItemProduto from "../produto/ListaItemProduto";

const CadastrarPedido = () => {

    const { id } = useParams();

    const { reset, register, handleSubmit } = useForm();

    const [aviso, setAviso] = useState("");
    const [idEditar, setIdEditar] = useState(null);
    const [clientes, setClientes] = useState([]);
    const [produtos, setProdutos] = useState([]);

    // Produtos adicionados ao pedido
    const [itens, setItens] = useState([]);

    useEffect(() => {
        carregarCliente();
        carregarProduto();

        if (id) {
            buscarPedido(id);
        }
    }, [id]);

    // Carregar clientes
    async function carregarCliente() {
        try {
            const response = await inAxios.get("cliente?listar");
            setClientes(response.data);
        } catch (error) {
            setAviso("Erro ao carregar clientes");
        }
    }

    // Carregar produtos
    async function carregarProduto() {
        try {
            const response = await inAxios.get("produto?listar");

            if (Array.isArray(response.data)) {
                setProdutos(response.data);
            } else {
                setAviso("API não retornou uma lista de produtos");
            }

        } catch (error) {
            setAviso("Erro ao carregar produtos");
        }
    }

    // Adicionar produto ao pedido
    function adicionarProduto(produto) {

        const existe = itens.find(
            item => item.produto_id === produto.id
        );

        if (existe) {
            setItens(itens.map(item =>
                item.produto_id === produto.id
                    ? { ...item, quantidade: item.quantidade + 1 }
                    : item
            ));
        } else {
            setItens([
                ...itens,
                {
                    produto_id: produto.id,
                    produto_descricao: produto.descricao || produto.nome,
                    quantidade: 1,
                    valor: Number(produto.valor ?? produto.preco)
                }
            ]);
        }
    }

    // Remover produto do pedido
    function removerProduto(idProduto) {
        setItens(itens.filter(
            item => item.produto_id !== idProduto
        ));
    }

    // Alterar quantidade
    function alterarQuantidade(idProduto, quantidade) {

        const qtd = Number(quantidade);

        if (qtd < 1) return;

        setItens(itens.map(item =>
            item.produto_id === idProduto
                ? { ...item, quantidade: qtd }
                : item
        ));
    }

    // Calcular total
    const valorTotal = itens.reduce(
        (total, item) =>
            total + item.valor * item.quantidade,
        0
    );

    // Buscar pedido
    async function buscarPedido(id) {
        try {
            const response = await inAxios.get(`pedido/${id}`);

            const pedido = response.data.pedido ?? response.data;

            reset({
                cliente_id: pedido.cliente_id
            });

            setIdEditar(id);

            // Carregar os itens existentes do pedido
            setItens((pedido.itens || []).map(item => ({
                produto_id: item.produto_id,
                produto_descricao: item.produto_descricao,
                quantidade: item.quantidade,
                valor: Number(item.valor ?? item.preco)
            })));

        } catch (error) {
            setAviso("Erro ao buscar pedido");
        }
    }

    // Cadastrar pedido

// Cadastrar pedido
const cadastrar = async (campos) => {

    try {

        if (!campos.cliente_id) {
            setAviso("Selecione um cliente");
            return;
        }

        if (itens.length === 0) {
            setAviso("Adicione pelo menos um produto");
            return;
        }

        const dados = {
            cliente: {
                id: Number(campos.cliente_id)
            },

            total: Number(valorTotal.toFixed(2)),

            itens: itens.map(item => ({
                quantidade: Number(item.quantidade),
                valor: Number(item.valor),

                produto: {
                    id: Number(item.produto_id)
                }
            }))
        };

        console.log("Dados enviados:", dados);

        const response = await inAxios.post(
            "pedido?cadastrar",
            dados
        );

        console.log("Pedido cadastrado:", response.data);

        setAviso("Pedido cadastrado com sucesso!");

        setItens([]);
        reset();

    } catch (error) {

        console.error("Erro ao cadastrar:", error);

        console.log("Resposta do servidor:",
            error.response?.data
        );

        setAviso(
            error.response?.data?.message ||
            error.response?.data?.detail ||
            "Erro ao cadastrar pedido"
        );
    }
};


    // Alterar pedido
    const alterar = async (id, campos) => {
        try {

            const dados = {
                cliente_id: Number(campos.cliente_id),
                itens: itens,
                total: valorTotal
            };

            const response = await inAxios.put(
                `pedido/${id}`,
                dados
            );

            console.log(response.data);

            setAviso("Pedido editado com sucesso");

        } catch (error) {
            console.log(error.response?.data);
            setAviso("Erro ao editar pedido");
        }
    };

    // Salvar
    const salvar = async (campos) => {

        if (idEditar) {
            await alterar(idEditar, campos);
        } else {
            await cadastrar(campos);
        }
    };

    return (
        <div className="container">

            <h1>
                {idEditar ? "Editar Pedido" : "Cadastrar Pedido"}
            </h1>

            {aviso && <p>{aviso}</p>}

            <form onSubmit={handleSubmit(salvar)}>

                <div>
                    <label>Clientes</label>

                    <select
                        {...register("cliente_id", {
                            required: true
                        })}
                    >
                        <option value="">
                            Selecione um Cliente
                        </option>

                        {clientes.map(cliente => (
                            <option
                                key={cliente.id}
                                value={cliente.id}
                            >
                                {cliente.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <h2>Lista de Produtos</h2>

                    <table border="1" className="table">

                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Nome</th>
                                <th>Descrição</th>
                                <th>Valor</th>
                                <th>Ação</th>
                            </tr>
                        </thead>

                        <tbody>
                            {produtos.map(produto => (
                                <ListaItemProduto
                                    key={produto.id}
                                    id={produto.id}
                                    nome={produto.nome}
                                    descricao={produto.descricao}
                                    valor={produto.valor ?? produto.preco}
                                    Adicionar={() => adicionarProduto(produto)}
                                    Remover={() => removerProduto(produto.id)}
                                />
                            ))}
                        </tbody>

                    </table>
                </div>

                <div>
                    <h2>Itens para o Pedido</h2>

                    <table border="1" className="table">

                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Produto</th>
                                <th>Valor</th>
                                <th>Quantidade</th>
                                <th>Subtotal</th>
                                <th>Ação</th>
                            </tr>
                        </thead>

                        <tbody>
                            {itens.map(item => (
                               
                                <tr key={item.produto_id}>
                                 <td>{item.produto_id}</td>
                                    <td>{item.produto_descricao}</td>

                                    <td>
                                        R$ {item.valor.toFixed(2)}
                                    </td>

                                    <td>
                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantidade}
                                            onChange={e =>
                                                alterarQuantidade(
                                                    item.produto_id,
                                                    e.target.value
                                                )
                                            }
                                        />
                                    </td>

                                    <td>
                                        R$ {
                                            (item.valor * item.quantidade).toFixed(2)
                                        }
                                    </td>

                                    <td>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removerProduto(item.produto_id)
                                            }
                                        >
                                            Remover
                                        </button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                    <h3>
                        Total do Pedido: R$ {valorTotal.toFixed(2)}
                    </h3>

                </div>

                <input
                    className="botao"
                    type="submit"
                    value="Fechar Pedido"
                />

            </form>

        </div>
    );
};

export default CadastrarPedido;
