
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { inAxios } from "../../ConfigAxios";


const Login = () => {
    const { reset, register, handleSubmit } = useForm();
    const [aviso, setAviso] = useState("");
    const navigate = useNavigate();

    const logar= async (campos) => {
        setAviso("");

        try {
            const response = await inAxios.post("cliente/login", {
                email: campos.email,
                senha: campos.senha
            });

            console.log("Resposta Login:", response.data);

            if (response.data.id) {
                // Salvar dados do cliente
                localStorage.setItem("cliente", JSON.stringify(response.data));

                setAviso(response.data.mensagem);

                reset();

                navigate("/cadastrarProduto");
            }

        } catch (error) {
            console.log("Erro Login:", error.response?.data || error);

            setAviso(
                error.response?.data?.mensagem ||
                "Email ou senha inválidos!"
            );
        }
    };

    return (
        <nav className="container">
            <h1>Login de Cliente</h1>

            {aviso && <p>{aviso}</p>}

            <form onSubmit={handleSubmit(logar)}>
                <div className="alinha">
                    <label>Email:</label>
                    <input
                        className="input"
                        type="email"
                        {...register("email")}
                        required
                    />
                </div>

                <div className="alinha">
                    <label>Senha:</label>
                    <input
                        className="input"
                        type="password"
                        {...register("senha")}
                        required
                    />
                </div>

                <input
                className="botao"
                    type="submit"
                    value="Logar"
                />
            </form>
        </nav>
    );
};

export default Login;
