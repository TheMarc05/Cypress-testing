export class LoginPage {
  url = "practice-test-login/";
  usernameField = '[name="username"]';
  passwordField = '[name="password"]';
  submitButton = "#submit";

  navigateToLogin() {
    cy.visit(this.url);
  }

  login(username, password) {
    cy.get(this.usernameField).type(username);
    cy.get(this.passwordField).type(password);
    cy.get(this.submitButton).click();
  }
}
