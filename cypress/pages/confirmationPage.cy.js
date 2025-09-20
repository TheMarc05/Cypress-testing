export class ConfirmationPage {
  successMessage = "strong";
  logoutButton = ".wp-block-button__link";

  checkTheLogin() {
    cy.get(this.successMessage).should("be.visible");
  }

  logout() {
    cy.get(this.logoutButton).click();
  }
}
