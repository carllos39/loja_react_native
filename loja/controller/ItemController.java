package br.com.loja.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import br.com.loja.model.ItemPedido;
import br.com.loja.service.ItemService;
import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/item")
@CrossOrigin(origins = "http://localhost:3000")
public class ItemController {
private final ItemService itemService;
public ItemController(ItemService itemService) {
	this.itemService = itemService;
}
@PostMapping
@ResponseStatus(HttpStatus.CREATED)
public ItemPedido cadastrar(@Valid @RequestBody ItemPedido itemPedido) {
	return itemService.cadastrar(itemPedido);
}
@GetMapping
public List<ItemPedido>listar(){
	return itemService.listar();
}
@GetMapping("/{id}")
public ItemPedido buscarPorId(@PathVariable Long id) {
	return itemService.buscarPorId(id);
}
@PutMapping("/{id}")
public ItemPedido editar(@Valid @PathVariable Long id,@RequestBody ItemPedido itemPedido) {
	return itemService.editar(id, itemPedido);
}
@DeleteMapping("/{id}")
public void excluir(@PathVariable Long id) {
	itemService.excluir(id);
}
}
