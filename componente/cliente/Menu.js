import { NavLink } from "react-router-dom";

const Menu = ()=>{
return(
    <nav className="menu">
        <div className="logo">
        <NavLink to="/">Loja de Diversos</NavLink>
    </div>
    <ul className="menu-links">
        <li>
            <NavLink to="/home"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Home  
            </NavLink>
        </li>
          <li>
            <NavLink to="/cadastrar"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Cadastrar Cliente  
            </NavLink>
        </li>
          <li>
            <NavLink to="/login"
            className={({isActive})=>(isActive ?"ativo":"")}>
              Login  
            </NavLink>
        </li>
    </ul>
    </nav>


);
};
export default Menu;