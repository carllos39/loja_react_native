package br.com.loja.reposity;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import br.com.loja.model.Pedido;
import java.util.List;
@Repository
public interface PedidoRepository extends CrudRepository<Pedido, Long> {
	@Query("""
		    SELECT DISTINCT p
		    FROM Pedido p
		    LEFT JOIN FETCH p.cliente
		    LEFT JOIN FETCH p.itens i
		    LEFT JOIN FETCH i.produto
		    """)
		List<Pedido> listarComClienteEItens();
}
