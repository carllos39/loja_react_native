
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { inAxios } from "../../ConfigAxios";
import ListaItemCliente from "./ListaItemCliente.js";

const ListaCliente = () => {

    const [clientes, setClientes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        carregarCliente();
    }, []);

    async function carregarCliente() {
        try {
            const response = await inAxios.get("cliente?listar");

            if (Array.isArray(response.data)) {
                setClientes(response.data);
            } else {
                alert("Api não retornou uma lista de cliente");
            }

        } catch (erro) {
            alert("Erro ao carregar cliente!");
            console.log(erro);
        }
    }

    async function excluir(id) {

        const confirma = window.confirm(
            "Confirma a exclusão do cliente!"
        );

        if (!confirma) return;

        try {
            const response = await inAxios.delete(`cliente/${id}`);

            alert(response.data.message);

            carregarCliente();

        } catch (error) {
            alert("Erro ao excluir cliente");
            console.log(error);
        }
    }

    function buscarCliente(id) {
        navigate(`/buscarCliente/${id}`);
    }

    return (
        <div className="container">

            <h1>Lista de Cliente</h1>

            <table border="1" className="table">

                <thead>
                    <tr>
                        <th>Id :</th>
                        <th>Nome :</th>
                        <th>Email :</th>
                        <th>Ações</th>
                         <th>Ações</th>
                    </tr>
                </thead>

                <tbody>
                    {clientes.map((cliente) => (
                        <ListaItemCliente
                            key={cliente.id}
                            id={cliente.id}
                            nome={cliente.nome}
                            email={cliente.email}
                            excluirClick={() => excluir(cliente.id)}
                            alterarClick={() => buscarCliente(cliente.id)}
                        />
                    ))}
                </tbody>

            </table>

        </div>
    );
};
export default ListaCliente;
