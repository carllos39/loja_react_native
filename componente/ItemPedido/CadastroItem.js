import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { inAxios } from "../../ConfigAxios";
import { useForm } from "react-hook-form";

const CadastrarItem = ()=>{
    const {id} = useParams();
    const {reset,register,handleSubmit} = useForm();
    const[aviso,setAviso] = useState("");
    const[idEditar,setIdEditar] = useState(null);
    const[produtos,setProdutos] = useState([]);
    const[pedidos,setPedidos] = useState([]);

    useEffect(()=>{
        if(id){
buscarItem(id);
        }
    },[id]);

    useEffect(()=>{
carregarProdutos();
        
    },[]);

    useEffect(()=>{
carregarPedidos();     
    },[]);

    async function buscarItem(id) {
        setAviso("");
        try{
const response = await inAxios.get(`item/${id}`);
reset(response.data);
   console.log(response.data); 
   setIdEditar(id);
        }catch(error){
     setAviso("Erro ao buscar Item Pedido!");
        }
    };

        async function carregarProdutos() {
        try{
const response = await inAxios.get("produto?listar");
setProdutos(response.data);
   console.log(response.data); 
   
        }catch(error){
     setAviso("Erro ao carregar produto!");
        }
    };
     async function carregarPedidos() {
        try{
const response = await inAxios.get("pedido?listar");
setPedidos(response.data);
   console.log(response.data); 
   
        }catch(error){
     setAviso("Erro ao carregar Pedido!");
        }
    };

 const cadastrar= async (campos)=>{
     try{
const response = await inAxios.post("item?cadastrar",{
quantidade:campos.quantidade,
valor:campos.valor,
produto_id:campos.produto_id,
pedido_id:campos.pedido_id
});
    console.log(response.data);
    setAviso("Item cadastrado com sucesso!");
    reset();
     }catch(error){
     setAviso("Erro ao cadastrar item");   
     }
    };
     const alterar= async (id,campos)=>{
     try{
const response = await inAxios.put(`tem/${id}`,{
quantidade:campos.quantidade,
valor:campos.valor,
produto_id:campos.produto_id,
pedido_id:campos.pedido_id
});
    console.log(response.data);
    setAviso("Item editado com sucesso!");
    reset();
     }catch(error){
     setAviso("Erro ao editar item");   
     }
    };
    const salvar =async(campos)=>{
if(idEditar){
await alterar(idEditar,campos);
}else{
    await cadastrar(campos);
}
    };
return(
    <div className="container">
  <h1>{idEditar?"Editar Item Pedido":"Cadastrar Item Pedido"}</h1>
  <form onSubmit={handleSubmit(salvar)}>
 <div>
    <label>Quantidade :</label>
    <input
    className="input"
    type="number"
    {...register("quantidade")}
    required/>
 </div>
  <div>
        <label>Valor :</label>
    <input
    className="input"
    type="number"
    step="0.01"
    {...register("valor")}
    required/>
 </div>
 <div>
    <label>Produto :</label>
    <select 
    {...register("produto_id",{
        required:true
    })}>
        <option value="">
            Seleciona um Produto
        </option>
        {produtos.map((produto)=>(
       <option key={produto.id}
       value={String(produto.id)}>
      {produto.nome}
       </option>
        ))}
      
    </select>
 </div>
  <div>
    <label>Pedido :</label>
    <select
    {...register("pedido_id",{
        required:true
    })}>
        <option value="">
            Selecione um Pedido
        </option>
        {pedidos.map((pedido)=>(
      <option key={pedido.id}
      value={String(pedido.id)}
      >
     {pedido.id}
      </option>
        ))}
   
    </select>
 </div>
  </form>
  <input
  className="botao"
  type="submit"
  value={idEditar?"Editar":"Cadastrar"}/>
    </div>
);
};
export default CadastrarItem;