import LoginPage from "../pages/loginPage";
import AppointmentPage from "../pages/appointmentPage";
import MenuPage from "../pages/menuPage";

describe("CURA Healthcare scenarios", () => {
  const loginPage = new LoginPage();
  const appointmentPage = new AppointmentPage();
  const menuPage = new MenuPage();

  const username = "John Doe";
  const password = "ThisIsNotAPassword";

  it("Scenario 2 - Appointment history empty", () => {
    loginPage.visit();
    loginPage.clickMakeAppointment();
    loginPage.login(username, password);

    menuPage.openMenu();
    menuPage.verifySidebarActive();
    menuPage.clickHistory();
    menuPage.verifyNoAppointmentText();
  });

  it("Scenario 1 - Make an Appointment", () => {
    loginPage.visit();
    loginPage.clickMakeAppointment();
    loginPage.login(username, password);

    appointmentPage.selectFacility("Seoul CURA Healthcare Center");
    appointmentPage.checkReadmission();
    appointmentPage.selectMedicaid();
    appointmentPage.setVisitDate("30/03/2026");
    appointmentPage.setComment("CURA Healthcare Service");
    appointmentPage.clickBookAppointment();

    appointmentPage.verifyFacility("Seoul CURA Healthcare Center");
    appointmentPage.verifyReadmission("Yes");
    appointmentPage.verifyProgram("Medicaid");
    appointmentPage.verifyVisitDate("30/03/2026");
    appointmentPage.verifyComment("CURA Healthcare Service");
  });
});