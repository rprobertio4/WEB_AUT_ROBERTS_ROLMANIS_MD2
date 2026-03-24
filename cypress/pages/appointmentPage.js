class AppointmentPage {
  selectFacility(facility) {
    cy.get("#combo_facility").select(facility);
  }

  checkReadmission() {
    cy.get("#chk_hospotal_readmission").check();
  }

  selectMedicaid() {
    cy.get("#radio_program_medicaid").check();
  }

  setVisitDate(date) {
    cy.get("#txt_visit_date").click();
    cy.get("#txt_visit_date").clear().type(date);
    cy.get("body").click(0, 0);
  }

  setComment(comment) {
    cy.get("#txt_comment").should("be.visible").click().type(comment);
  }

  clickBookAppointment() {
    cy.get("#btn-book-appointment").click();
  }

  verifyFacility(facility) {
    cy.get("#facility").should("have.text", facility);
  }

  verifyReadmission(expectedValue) {
    cy.get("#hospital_readmission").should("have.text", expectedValue);
  }

  verifyProgram(program) {
    cy.get("#program").should("have.text", program);
  }

  verifyVisitDate(date) {
    cy.get("#visit_date").should("have.text", date);
  }

  verifyComment(comment) {
    cy.get("#comment").should("have.text", comment);
  }
}

export default AppointmentPage;