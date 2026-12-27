package br.com.loja.model;

import java.math.BigDecimal;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
@Entity
public class Produto {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;
	@NotBlank(message = "O nome é obrigatório")
	@Column(name = "nome")
private String nome;
	@NotBlank(message = "A descrição é obrigatório")
	@Column(name = "descricao")
private String descricao;
	@PositiveOrZero(message = "Informe um valor valido")
private BigDecimal valor;
public Produto() {

}
public Produto(Long id, String nome, String descricao, BigDecimal valor) {
	super();
	this.id = id;
	this.nome = nome;
	this.descricao = descricao;
	this.valor = valor;
}
public Long getId() {
	return id;
}
public void setId(Long id) {
	this.id = id;
}
public String getNome() {
	return nome;
}
public void setNome(String nome) {
	this.nome = nome;
}
public String getDescricao() {
	return descricao;
}
public void setDescricao(String descricao) {
	this.descricao = descricao;
}
public BigDecimal getValor() {
	return valor;
}
public void setValor(BigDecimal valor) {
	this.valor = valor;
}


}
