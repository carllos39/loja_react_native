
package br.com.loja.reposity;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import br.com.loja.model.ItemPedido;
import java.util.List;

public interface ItemRepository extends CrudRepository<ItemPedido, Long> {

    @Query("""
        SELECT i FROM ItemPedido i
        JOIN FETCH i.produto
        JOIN FETCH i.pedido
    """)
    List<ItemPedido> listarComProdutoEPedido();
}
