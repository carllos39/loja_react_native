package br.com.loja.reposity;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import br.com.loja.model.Cliente;

@Repository
public interface ClienteRepository extends CrudRepository<Cliente, Long> {
boolean existsByEmail(String email);
Optional<Cliente>findByEmail(String email);
}
