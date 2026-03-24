class MenuPage {
  openMenu() {
    cy.get("#menu-toggle").click();
  }

  verifySidebarActive() {
    cy.get("#sidebar-wrapper").should("be.visible");
  }

  clickHistory() {
    cy.contains("History").click();
  }

  verifyNoAppointmentText() {
    cy.contains("No appointment").should("be.visible");
  }
}

export default MenuPage;