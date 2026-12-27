package br.com.loja.reposity;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import br.com.loja.model.Produto;

@Repository
public interface ProdutoRepository extends CrudRepository<Produto, Long> {
boolean existsByNome(String nome);
}
