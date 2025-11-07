import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

Given("Kullanıcı Girişi sayfasına gittim", () => {
  cy.clearLocalStorage();
  cy.visit("http://localhost:3000/login");
});

When("kullanıcı {string} e-posta ve {string} şifresini girdi", (email, password) => {
  if (email) {
    cy.get('[data-cy="email-input"]').clear().type(email);
  } else {
    cy.get('[data-cy="email-input"]').clear();
  }
  
  if (password) {
    cy.get('[data-cy="password-input"]').clear().type(password);
  } else {
    cy.get('[data-cy="password-input"]').clear();
  }
});

When("Giriş Yap butonuna tıkladı", () => {
  cy.get('[data-cy="login-button"]').click();
});

When("kullanıcı {string} butonuna tıkladı", (buttonText) => {
  cy.get('[data-cy="logout-button"]', { timeout: 10000 }).click();
});

Then("kullanıcı ana sayfaya yönlendirilmemeli", () => {
  cy.url().should('include', '/login');
});

Then("kullanıcı ana sayfaya yönlendirilmelidir", () => {
  cy.url().should('include', '/dashboard', { timeout: 5000 });
  cy.wait(1500); // Dashboard render olması için bekle
});

Then("kullanıcı giriş sayfasına yönlendirilmelidir", () => {
  cy.url().should('include', '/login');
});

Then("E-posta alanı boş uyarısını görmeli", () => {
  cy.get('[data-cy="login-message"]').should('contain.text', 'E-posta');
});

Then("Şifre alanı boş uyarısını görmeli", () => {
  cy.get('[data-cy="login-message"]').should('contain.text', 'Şifre');
});

Then("Hatalı şifre uyarısını görmeli", () => {
  cy.get('[data-cy="login-message"]').should('contain.text', 'hatalı');
});

Then("{string} mesajını görmeli", (message) => {
  cy.get('[data-cy="welcome-message"]', { timeout: 10000 }).should('be.visible').and('contain.text', message);
});