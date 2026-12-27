package br.com.loja.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.loja.model.Cliente;
import br.com.loja.reposity.ClienteRepository;
import java.util.List;

@Service
public class ClienteService {
private final ClienteRepository clienteRepository;
private PasswordEncoder passwordEncoder;

public ClienteService(ClienteRepository clienteRepository,
		PasswordEncoder passwordEncoder) {
	this.clienteRepository = clienteRepository;
	this.passwordEncoder = passwordEncoder;
}
public Cliente autenticar(String email,String senha) {
	Cliente cliente = clienteRepository.findByEmail(email).orElseThrow(()->new ResponseStatusException(
			HttpStatus.UNAUTHORIZED,
			"Email ou senha inválido!"
			));
	if(!passwordEncoder.matches(senha, cliente.getSenha())) {
		throw new ResponseStatusException(
				HttpStatus.UNAUTHORIZED,
				"Email ou senha inválido!"
				);
	}
	return cliente;
}
public Cliente cadastrar(Cliente cliente) {
	if(clienteRepository.existsByEmail(cliente.getEmail())) {
	throw new ResponseStatusException(
			HttpStatus.CONFLICT,
			"Email já cadastrado!"
			);
	}
	String senhaCriptografada = passwordEncoder.encode(cliente.getSenha());
	cliente.setSenha(senhaCriptografada);
	cliente.setId(null);
	return clienteRepository.save(cliente);
}
public List<Cliente>listar(){
	return (List<Cliente>) clienteRepository.findAll();
}
public Cliente buscarPorId(Long id) {
	return clienteRepository.findById(id).orElseThrow(()->new ResponseStatusException(
			HttpStatus.NOT_FOUND,
			"Cliente não encotrado!"
			));
}
public Cliente editar(Long id,Cliente dados) {
	Cliente cliente =buscarPorId(id);
	 
	boolean emailDeOutroCliente = clienteRepository.existsByEmail(dados.getEmail())
			&& !cliente.getEmail().equalsIgnoreCase(dados.getEmail());
	
	if(emailDeOutroCliente) {
		throw new ResponseStatusException(
			HttpStatus.CONFLICT,
			"Email já usado por outro cliente!"
				);
		
	}
	cliente.setEmail(dados.getEmail());
	
	//Só altera a senha se for alterada
	if(dados.getSenha()!=null && dados.getSenha().isBlank()) {
		String senhaCriptografada =passwordEncoder.encode(dados.getSenha());
		cliente.setSenha(senhaCriptografada);
	}
	return clienteRepository.save(cliente);
}
public void excluir(Long id) {
	Cliente cliente = buscarPorId(id);
	clienteRepository.delete(cliente);
}
}

