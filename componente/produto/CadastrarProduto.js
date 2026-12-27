import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { inAxios } from "../../ConfigAxios";
import ListaItemProduto from "./ListaItemProduto";

const CadastrarProduto= ()=>{
    const {id} = useParams();
    const {reset,register,handleSubmit}=useForm();
    const [aviso,setAviso] = useState("");
    const [idEditar,setIdEditar] = useState(null);
    const [produtos,setProdutos] = useState([]);

    useEffect(()=>{
        if(id){
buscarProduto(id);
        }
    },[id]);

    useEffect(()=>{
carregarProduto();
    },[]);

    async function carregarProduto() {
        try{
const response = await inAxios.get("produto?listar");
if(Array.isArray(response.data)){
setProdutos(response.data);
}else{
    alert("Api não retornou uma lista de produtos");
}
        }catch(error){
            alert("Erro ao carregar produtos");
        }
    };

    async function buscarProduto(id) {
        try{
const response = await inAxios.get(`produto/${id}`);
reset(response.data);
console.log(response.data);
setIdEditar(id);
        }catch(error){
            setAviso("Não foi possível carregar produto");
        }
    };

    const cadastrar = async (campos)=>{
try{
    const response = await inAxios.post("produto?cadastrar",{
        nome:campos.nome,
        descricao:campos.descricao,
        valor:campos.valor
    });
    console.log(response.data);
    setAviso("Produto cadastrado com sucesso!");
    reset();

}catch(error){
setAviso("Produto não cadastrado!");
}
};
    const alterar = async (id, campos) => {
        try {
            const response = await inAxios.put(
                `produto/${id}`, {
                nome: campos.nome,
                descricao: campos.descricao,
                valor: campos.valor
            }
            );
            console.log(response.data);
            setAviso("Produto alterado com sucesso");
        } catch (error) {
            alert("Erro ao alterar produto");
        }
    };
    const salvar =async(campos)=>{
if(idEditar){
await alterar(idEditar,campos);
}else{
    await cadastrar(campos);
}
    };

    async function excluir(id) {
        const confirma =window.confirm(
            "Deseja excluir o produto!"
        );
        if(!confirma) return;
       try{
const response = await inAxios.delete(`produto/${id}`);
alert(response.data.message);
carregarProduto();
       }catch(error){
        alert("Erro ao excluir produto");
       } 
    };
    

return(
<div className="container">
    <h1>{idEditar?"Editar Produto":"Cadastrar produto"}</h1>
    <form onSubmit={handleSubmit(salvar)}>
     <div className="alinha">
        <label>Nome do Produto:</label>
        <input
        className="input"
        type="text"
        {...register("nome")}
        required
        />
     </div>
        <div className="alinha">
        <label>Descrição :</label>
        <input
        className="input"
        type="text"
        {...register("descricao")}
        required
        />
     </div>
        <div className="alinha">
        <label>Preço:</label>
        <input
        className="input"
        type="number"
        step="0.01"
        {...register("valor")}
        required
        />
     </div>
     <input 
     className="botao"
     type="submit"
     value={idEditar?"Editar":"Cadastrar"}/>
    </form>

            <h2>Lista de Produtos</h2>

                    <table border="1" className="table">

                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Nome</th>
                                <th>Descrição</th>
                                <th>Valor</th>
                                <th>Ação</th>
                                <th>Ação</th>
                            </tr>
                        </thead>

                        <tbody>
                              {produtos.map(produto => (
                            <tr  key={produto.id}>
                        
                                 <td>{produto.id}</td>
                                   <td>{produto.nome}</td>
                                    <td>{produto.descricao}</td>

                                    <td>
                                        R$ {Number(produto.valor).toFixed(2)}
                                    </td>
                                         <td>
                <button 
                className="btnExcluir"
                onClick={()=>excluir(produto.id)}
                title="Excluir"
                >
               X
                </button>
            </td>

                   <td>
                <button 
                className="btnAlterar"
                onClick={()=>buscarProduto(produto.id)}
                title="Alterar"
                >
                --
                </button>
            </td>
                                    

                              </tr>  
                            ))}
                        </tbody>

                    </table>

</div>
);
};
export default CadastrarProduto;