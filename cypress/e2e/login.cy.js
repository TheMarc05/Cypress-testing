import { LoginPage } from "../pages/loginPage.cy.js";
import { ConfirmationPage } from "../pages/confirmationPage.cy.js";

const loginPage = new LoginPage();
const confirmationPage = new ConfirmationPage();

it("Login test", () => {
  loginPage.navigateToLogin();
  loginPage.login("student", "Password123");
  confirmationPage.checkTheLogin();
  confirmationPage.logout();
});
