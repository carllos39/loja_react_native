package br.com.loja.controller;


import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.com.loja.model.Produto;
import br.com.loja.service.ProdutoService;
import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/produto")
@CrossOrigin(origins = "http://localhost:3000")
public class ProdutoController {
private final ProdutoService produtoService;
public ProdutoController(ProdutoService produtoService) {
	this.produtoService = produtoService;
}
@PostMapping
public Produto cadastrar(@Valid @RequestBody Produto produto) {
	return produtoService.cadastrar(produto);
}
@GetMapping
public List<Produto>listar(){
	return produtoService.listar();
}
@GetMapping("/{id}")
public Produto buscarPorId(@PathVariable Long id) {
	return produtoService.buscarPorId(id);
			
}
@PutMapping("/{id}")
public Produto editar(@Valid @PathVariable Long id,@RequestBody Produto produto) {
	return produtoService.editar(id, produto);
}
@DeleteMapping("/{id}")
public void excluir(@PathVariable Long id) {
	produtoService.excluir(id);
}
}
