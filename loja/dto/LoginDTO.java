package br.com.loja.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record LoginDTO(@Email(message="Informe um email valido")
@NotBlank(message="O email é obrigatório")
String email,
String senha) {
	
}
