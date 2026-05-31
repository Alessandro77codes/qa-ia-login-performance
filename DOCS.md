# 📋 Documentação de Testes: Sistema de Autenticação Inteligente

## 1. Regras de Negócio (Requisitos do Sistema)
* **RN01 - Critérios da Senha:** A senha deve conter no mínimo 8 caracteres, incluindo pelo menos uma letra maiúscula, um número e um caractere especial.
* **RN02 - Bloqueio de Conta:** Após 3 tentativas consecutivas de login com senha incorreta sob o mesmo e-mail, a conta deve ser bloqueada temporariamente por 15 minutos para prevenção de ataques de força bruta.
* **RN03 - Persistência da Sessão:** A opção "Lembrar-me" deve manter o usuário conectado por 7 dias, salvando um token seguro no armazenamento local (LocalStorage).

---

## 🛠️ 2. Cenários de Teste em BDD (Gherkin)
*A IA mapeou os cenários com base nas regras de negócio para garantir cobertura total (Caminho Feliz, Exceções e Limites).*

### Funcionalidade: Login de Usuário

  Como um usuário cadastrado na plataforma
  Quero realizar a autenticação informando minhas credenciais
  Para acessar o painel restrito do sistema

  Cenário: Autenticação realizada com sucesso (Caminho Feliz)
    Dado que o usuário está na página de login
    Quando ele inserir o e-mail válido "sucesso@teste.com"
    E a senha correta "Automação@2026"
    E clicar no botão "Entrar"
    Então o sistema deve redirecionar o usuário para a página de Dashboard
    E exibir a mensagem de boas-vindas "Olá, Alessandro!"

  Cenário: Bloqueio de conta após 3 tentativas inválidas (Fluxo de Exceção)
    Dado que o usuário inseriu um e-mail válido na página de login
    Quando ele tentar realizar o login por 3 vezes consecutivas usando uma senha incorreta
    Então o sistema deve exibir a mensagem de alerta "Conta bloqueada por 15 minutos devido a múltiplas tentativas incorretas."
    E o botão de envio deve ficar desabilitado temporariamente

  Cenário: Validação de campos obrigatórios vazios (Teste de Limite)
    Dado que o usuário está na página de login
    Quando ele tentar clicar no botão "Entrar" sem preencher o e-mail e a senha
    Então o sistema deve exibir alertas visuais abaixo de cada campo informando "Campo obrigatório"
    E não deve recarregar a página 