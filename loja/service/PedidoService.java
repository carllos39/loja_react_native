
package br.com.loja.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import br.com.loja.model.Cliente;
import br.com.loja.model.ItemPedido;
import br.com.loja.model.Pedido;
import br.com.loja.model.Produto;
import br.com.loja.reposity.ClienteRepository;
import br.com.loja.reposity.PedidoRepository;
import br.com.loja.reposity.ProdutoRepository;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final ClienteRepository clienteRepository;
    private final ProdutoRepository produtoRepository;

    public PedidoService(
            PedidoRepository pedidoRepository,
            ClienteRepository clienteRepository,
            ProdutoRepository produtoRepository) {

        this.pedidoRepository = pedidoRepository;
        this.clienteRepository = clienteRepository;
        this.produtoRepository = produtoRepository;
    }

    // Cadastrar pedido
    

@Transactional
public Pedido cadastrar(Pedido pedido) {

    // 1. Validar pedido
    if (pedido == null) {
        throw new ResponseStatusException(
            HttpStatus.BAD_REQUEST,
            "Dados do pedido não informados"
        );
    }

    // 2. Validar cliente
    if (pedido.getCliente() == null ||
        pedido.getCliente().getId() == null) {

        throw new ResponseStatusException(
            HttpStatus.BAD_REQUEST,
            "Selecione um cliente para o pedido"
        );
    }

    // 3. Validar itens
    if (pedido.getItens() == null ||
        pedido.getItens().isEmpty()) {

        throw new ResponseStatusException(
            HttpStatus.BAD_REQUEST,
            "Adicione pelo menos um produto ao pedido"
        );
    }

    // 4. Buscar cliente no banco
    Cliente cliente = clienteRepository
        .findById(pedido.getCliente().getId())
        .orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Cliente não encontrado"
        ));

    pedido.setCliente(cliente);

    // 5. Preparar itens do pedido
    for (ItemPedido item : pedido.getItens()) {

        if (item == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Item do pedido inválido"
            );
        }

        // Validar produto
        if (item.getProduto() == null ||
            item.getProduto().getId() == null) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Produto não informado"
            );
        }

        // Validar quantidade
        if (item.getQuantidade() <= 0) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Quantidade deve ser maior que zero"
            );
        }

        // Validar valor
        if (item.getValor() == null ||
            item.getValor() < 0) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Valor do produto inválido"
            );
        }

        // Buscar produto no banco
        Produto produto = produtoRepository
            .findById(item.getProduto().getId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Produto não encontrado"
            ));

        // Associar produto e pedido
        item.setProduto(produto);
        item.setPedido(pedido);
    }

    // 6. Salvar pedido e itens
    return pedidoRepository.save(pedido);
}


    // Listar pedidos
    public List<Pedido> listar() {
        return pedidoRepository.listarComClienteEItens();
    }

    // Buscar pedido por ID
    public Pedido buscarPorId(Long id) {

        return pedidoRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Pedido não encontrado"
            ));
    }

    // Editar pedido
    @Transactional
    public Pedido editar(Long id, Pedido dados) {

        Pedido pedido = buscarPorId(id);

        if (dados.getCliente() == null ||
            dados.getCliente().getId() == null) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Selecione um cliente"
            );
        }

        Cliente cliente = clienteRepository
            .findById(dados.getCliente().getId())
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Cliente não encontrado"
            ));

        pedido.setCliente(cliente);
        

        // Atualizar os itens
        pedido.getItens().clear();

        if (dados.getItens() != null) {

            dados.getItens().forEach(item -> {
                item.setPedido(pedido);
                pedido.getItens().add(item);
            });
        }

        return pedidoRepository.save(pedido);
    }

    // Excluir pedido
    @Transactional
    public void excluir(Long id) {

        Pedido pedido = buscarPorId(id);

        pedidoRepository.delete(pedido);
    }
}


