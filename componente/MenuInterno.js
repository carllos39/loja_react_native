import { NavLink } from "react-router-dom";

const MenuInterno = ()=>{
return(
    <nav className="menu">
        <div className="logo">
        <NavLink to="/">Loja de Diversos</NavLink>
    </div >
    <ul className="menu-links">
         <li >
            <NavLink to="/home"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Home  
            </NavLink>
        </li>
      <li >
            <NavLink to="/listaCliente"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Lista de Cliente 
            </NavLink>
        </li>
         <li>
            <NavLink to="/cadastrarProduto"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Cadastrar Produto 
            </NavLink>
        </li>
    
             <li>
            <NavLink to="/cadastrarPedido"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Cadastrar Pedido  
            </NavLink>
        
        </li>
                 <li>
            <NavLink to="/listaPedido"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Lista de Pedido  
            </NavLink>
        </li>
    </ul>
    </nav>


);
};
export default MenuInterno;