describe('Funcionalidade: Autenticação de Usuário', () => {

  beforeEach(() => {
    // Simula a entrada na página de login fictícia do nosso sistema
    cy.visit('https://automationexercise.com/login'); 
  });

  it('Cenário: Autenticação realizada com sucesso (Caminho Feliz)', () => {
    // Dado que o usuário insere credenciais válidas geradas no plano de testes
    cy.get('[data-qa="login-email"]').type('alessandrovirtual@teste.com');
    cy.get('[data-qa="login-password"]').type('123456');
    
    // Quando ele clica no botão de entrar
    cy.get('[data-qa="login-button"]').click();
    
    // Então o sistema valida o sucesso do login
    cy.contains('Logged in as').should('be.visible');
  });

  it('Cenário: Validação de campos obrigatórios vazios (Teste de Limite)', () => {
    // Quando o usuário tenta entrar sem preencher nenhum campo
    cy.get('[data-qa="login-button"]').click();
    
    // Então o navegador impede o envio (validando que o formulário não recarrega a página)
    cy.get('[data-qa="login-email"]').should('be.visible');
  });
});