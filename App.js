
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import Menu from './componente/cliente/Menu';
import Cadastrar from './componente/cliente/Cadastrar';
import Login from './componente/cliente/Login';
import CadastrarProduto from './componente/produto/CadastrarProduto';
import MenuInterno from './componente/MenuInterno';

import CadastrarPedido from './componente/Pedido/CadastrarPedido';
import ListaCliente from './componente/cliente/ListaCliente';

import ListaPedido from './componente/Pedido/ListaPedido';

function App() {
  return (
  
<Routes>
   {/*=============Cliente=======*/}
  <Route

  path="/"
  element={
    <>
    <Menu/>
    <Home/>
    </>
  }/>
    <Route
  path="/home"
  element={
    <>
    <Menu/>
    <Home/>
    </>
  }/>
      <Route
  path="/cadastrar"
  element={
    <>
    <Menu/>
    <Cadastrar/>
    </>
  }/>
      <Route
  path="/login"
  element={
    <>
    <Menu/>
    <Login/>
    </>
  }/>
        <Route
  path="/listaCliente"
  element={
    <>
    <MenuInterno/>
    <ListaCliente/>
    </>
  }/>
  <Route
  path="/buscarCliente/:id"
  element={
    <>
    <MenuInterno/>
    <Cadastrar/>
    </>
  }/>
     {/*=============Produto=======*/}
  <Route
  path="/cadastrarProduto"
  element={
    <>
    <MenuInterno/>
    <CadastrarProduto/>
    </>
  }
  />

    <Route
  path="/buscarProduto/:id"
  element={
    <>
    <MenuInterno/>
    <CadastrarProduto/>
    </>
  }/>
    {/*=============Pedido=======*/}


  
    <Route
  path="/cadastrarPedido"
  element={
    <>
    <MenuInterno/>
    <CadastrarPedido/>
    </>
  }
  />
 <Route
  path="/listaPedido"
  element={
    <>
    <MenuInterno/>
    <ListaPedido/>
    </>
  }
  />
</Routes>
  );
}

export default App;
