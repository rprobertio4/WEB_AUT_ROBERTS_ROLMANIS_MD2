class LoginPage {
  visit() {
    cy.visit("https://katalon-demo-cura.herokuapp.com/");
  }

  clickMakeAppointment() {
    cy.contains("Make Appointment").click();
  }

  enterUsername(username) {
    cy.get("#txt-username").type(username);
  }

  enterPassword(password) {
    cy.get("#txt-password").type(password);
  }

  clickLogin() {
    cy.get("#btn-login").click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }
}

export default LoginPage;