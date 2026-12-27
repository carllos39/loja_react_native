package br.com.loja.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.RequestEntity;
import org.springframework.http.ResponseEntity;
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

import br.com.loja.dto.LoginDTO;
import br.com.loja.model.Cliente;
import br.com.loja.service.ClienteService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cliente")
@CrossOrigin(origins = "http://localhost:3000")
public class ClienteController {
private final ClienteService clienteService;
public ClienteController(ClienteService clienteService) {
	this.clienteService = clienteService;
}
@PostMapping("/login")
public ResponseEntity<Map<String, Object>> login(
        @Valid @RequestBody LoginDTO dados) {

    Cliente cliente = clienteService.autenticar(
            dados.email(),
            dados.senha()
    );

    Map<String, Object> resposta = Map.of(
            "mensagem", "Login realizado com sucesso!",
            "id", cliente.getId(),
            "nome", cliente.getNome(),
            "email", cliente.getEmail()
    );

    return ResponseEntity.ok(resposta);
}
@PostMapping
@ResponseStatus(HttpStatus.CREATED)
public Cliente cadastrar(@Valid @RequestBody Cliente cliente) {
return clienteService.cadastrar(cliente);
}
@GetMapping
public List<Cliente>listar(){
	return clienteService.listar();
}
@GetMapping("/{id}")
public Cliente buscarPorId(@PathVariable Long id) {
	return clienteService.buscarPorId(id);
}
@PutMapping("/{id}")
public Cliente editar(@PathVariable Long id,@Valid @RequestBody Cliente cliente) {
	return clienteService.editar(id, cliente);
	

}
@DeleteMapping("/{id}")
public void excluir(@PathVariable Long id) {
	clienteService.excluir(id);
}
}
