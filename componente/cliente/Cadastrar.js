import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { inAxios } from "../../ConfigAxios";
import { useParams } from "react-router-dom";

const Cadastrar = () => {
const {id} = useParams();
    const { reset, handleSubmit, register } = useForm();
    const [aviso, setAviso] = useState("");
    const [idEditar, setIdEditar] = useState(null);

    useEffect(() => {
        if(id){
   buscarCliente(id);
        }
     
    }, [id]);

    async function buscarCliente(id) {
        try {
            const response = await inAxios.get(
                `cliente/${id}`
            );
            reset(response.data);
            console.log(response.data);
            setIdEditar(id);
        } catch (error) {
            setAviso("Não foi possível carregar Id do cliente");
        }

    };

    const cadastrar = async (campos) => {
        try {
            const response = await inAxios.post(
                "cliente?cadastrar", {
                nome: campos.nome,
                email: campos.email,
                senha: campos.senha
            }
            );
            console.log(response.data);
            setAviso("Cliente cadastrado com sucesso");
            reset();
        } catch (error) {
            alert("Erro ao cadastrar cliente");
        }
    };

    const alterar = async (id, campos) => {
        try {
            const response = await inAxios.put(
                `cliente/${id}`, {
                nome: campos.nome,
                email: campos.email,
                senha: campos.senha
            }
            );
            console.log(response.data);
            setAviso("Cliente alterado com sucesso");
        } catch (error) {
            alert("Erro ao alterar cliente");
        }
    };
    const salvar = async (campos) => {
        if (idEditar) {
            await alterar(idEditar, campos);
        } else {
            await cadastrar(campos);
        }
    };

    return (
        <div className="container">
            <h1>{idEditar?"Alterar Cliente":"Cadastrar Cliente"}</h1>
            <form onSubmit={handleSubmit(salvar)}>
                <div className="alinha">
                    <label>Nome :</label>
                    <input
                        className="input"
                        type="text"
                        {...register("nome")}
                        required
                    />
                </div >
                <div className="alinha">
                    <label>Email :</label>
                    <input
                        className="input"
                        type="email"
                        {...register("email")}
                        required
                    />
                </div>
                <div className="alinha">
                <label>Senha :</label>
                <input
                    className="input"
                    type="password"
                    {...register("senha")}
                    required
                />
                </div>
             <input
             type="submit"
             className="botao"
             value={idEditar?"Alterar":"Cadastrar"}
             />
            </form>
        </div>
    );
};
export default Cadastrar;