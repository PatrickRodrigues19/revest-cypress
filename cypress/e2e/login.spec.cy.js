describe("Acessando a aplicação web", () => {
  // Teste para acessar a home page do Re-vest
  it("Acessando a home page do Re-vest", () => {
    cy.visit("http://localhost:5173/");
  });
});

describe("Testando o login", () => {
  // Teste para acessar a página de login e realizar o login com sucesso
  it("Acessando a página de login", () => {
    cy.visit("http://localhost:5173/");
    cy.contains("Login").click();

    // Realizando o login com credenciais válidas
    cy.get('input[name="email"]').type(Cypress.env("ADMIN_EMAIL"));
    cy.get('input[name="senha"]').type(Cypress.env("ADMIN_SENHA"));
    cy.contains("Entrar").click();
    cy.url().should("include", "/dashboard");
  });
});

describe("Testando o login com erro", () => {
  // Teste para verificar o comportamento do sistema ao inserir credenciais inválidas
  it("Deve exibir mensagem de erro ao inserir credenciais inválidas", () => {
    cy.visit("http://localhost:5173/");
    cy.contains("Login").click();

    // Credenciais inválidas
    cy.get('input[name="email"]').type(Cypress.env("ADMIN_EMAIL_ERRADO"));
    cy.get('input[name="senha"]').type(Cypress.env("ADMIN_SENHA_ERRADA"));
    cy.contains("Entrar").click();

    // Validação do SweetAlert
    cy.get(".swal-modal").should("be.visible"); // verifica se o modal abriu
    cy.get(".swal-title").should("have.text", "Erro"); // valida título
    cy.get(".swal-text").should("have.text", "Usuário ou senha inválidos"); // valida mensagem
  });
});
