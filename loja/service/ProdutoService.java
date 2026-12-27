package br.com.loja.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import br.com.loja.model.Produto;
import br.com.loja.reposity.ProdutoRepository;
import java.util.List;
@Service
public class ProdutoService {
private final ProdutoRepository produtoRepository;
public ProdutoService(ProdutoRepository produtoRepository) {
	this.produtoRepository = produtoRepository;
}
public Produto cadastrar(Produto produto) {
	if(produtoRepository.existsByNome(produto.getNome())) {
		throw new ResponseStatusException(
		HttpStatus.CONFLICT,
		"Produto já cadastrado!"
				);
	}
	return produtoRepository.save(produto);
	
}
public List<Produto>listar(){
	return (List<Produto>) produtoRepository.findAll();
}
public Produto buscarPorId(Long id) {
	return produtoRepository.findById(id).orElseThrow(()->new ResponseStatusException(
		HttpStatus.NOT_FOUND,
		"Produto não encontrado!"
			));
}
public Produto editar(Long id, Produto dados) {

    Produto produto = buscarPorId(id);

    boolean produtoCadastradoPorOutro =
            produtoRepository.existsByNome(dados.getNome())
            && !produto.getNome().equalsIgnoreCase(dados.getNome());

    if (produtoCadastradoPorOutro) {
        throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Produto já cadastrado!"
        );
    }

    produto.setNome(dados.getNome());
    produto.setDescricao(dados.getDescricao());
    produto.setValor(dados.getValor());
 

    return produtoRepository.save(produto);
}


public void excluir(Long id) {
	Produto produto =buscarPorId(id);
	produtoRepository.delete(produto);
}
}
