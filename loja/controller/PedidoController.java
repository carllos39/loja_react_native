
package br.com.loja.controller;

import java.util.List;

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

import br.com.loja.model.Pedido;
import br.com.loja.service.PedidoService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/pedido")
@CrossOrigin(origins = "http://localhost:3000")
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    // Cadastrar pedido
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Pedido cadastrar(@Valid @RequestBody Pedido pedido) {

        return pedidoService.cadastrar(pedido);
    }

    // Listar pedidos
    @GetMapping
    public List<Pedido> listar() {

        return pedidoService.listar();
    }

    // Buscar pedido por ID
    @GetMapping("/{id}")
    public Pedido buscarPorId(@PathVariable Long id) {

        return pedidoService.buscarPorId(id);
    }

    // Editar pedido
    @PutMapping("/{id}")
    public Pedido editar(
            @PathVariable Long id,
            @Valid @RequestBody Pedido pedido) {

        return pedidoService.editar(id, pedido);
    }

    // Excluir pedido
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {

        pedidoService.excluir(id);
    }
}


