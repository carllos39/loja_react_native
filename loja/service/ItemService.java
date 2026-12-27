
package br.com.loja.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import br.com.loja.model.ItemPedido;
import br.com.loja.model.Pedido;
import br.com.loja.model.Produto;
import br.com.loja.reposity.ItemRepository;
import br.com.loja.reposity.PedidoRepository;
import br.com.loja.reposity.ProdutoRepository;

@Service
public class ItemService {

    private final ItemRepository itemRepository;
    private final PedidoRepository pedidoRepository;
    private final ProdutoRepository produtoRepository;

    public ItemService(
            ItemRepository itemRepository,
            PedidoRepository pedidoRepository,
            ProdutoRepository produtoRepository) {

        this.itemRepository = itemRepository;
        this.pedidoRepository = pedidoRepository;
        this.produtoRepository = produtoRepository;
    }

    // Cadastrar item
    @Transactional
    public ItemPedido cadastrar(ItemPedido dados) {

        if (dados.getPedido() == null ||
            dados.getPedido().getId() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Selecione um pedido!"
            );
        }

        if (dados.getProduto() == null ||
            dados.getProduto().getId() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Selecione um produto!"
            );
        }

        if (dados.getQuantidade() <= 0) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Informe uma quantidade válida!"
            );
        }

        Pedido pedido = pedidoRepository.findById(
            dados.getPedido().getId()
        ).orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Pedido não encontrado!"
        ));

        Produto produto = produtoRepository.findById(
            dados.getProduto().getId()
        ).orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Produto não encontrado!"
        ));

        dados.setPedido(pedido);
        dados.setProduto(produto);

        pedido.getItens().add(dados);

        return itemRepository.save(dados);
    }

    // Listar itens
    @Transactional(readOnly = true)
    public List<ItemPedido> listar() {
        return (List<ItemPedido>) itemRepository.findAll();
    }

    // Buscar item por ID
    @Transactional(readOnly = true)
    public ItemPedido buscarPorId(Long id) {

        return itemRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Item não encontrado!"
            ));
    }

    // Editar item
    @Transactional
    public ItemPedido editar(Long id, ItemPedido dados) {

        ItemPedido item = buscarPorId(id);

        if (dados.getQuantidade() <= 0) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Informe uma quantidade válida!"
            );
        }

        if (dados.getProduto() == null ||
            dados.getProduto().getId() == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Selecione um produto!"
            );
        }

        Produto produto = produtoRepository.findById(
            dados.getProduto().getId()
        ).orElseThrow(() -> new ResponseStatusException(
            HttpStatus.NOT_FOUND,
            "Produto não encontrado!"
        ));

        item.setProduto(produto);
        item.setQuantidade(dados.getQuantidade());
        item.setValor(dados.getValor());

        return itemRepository.save(item);
    }

    // Excluir item
    @Transactional
    public void excluir(Long id) {

        ItemPedido item = buscarPorId(id);

        itemRepository.delete(item);
    }
}


