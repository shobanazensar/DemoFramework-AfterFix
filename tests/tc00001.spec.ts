import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

test.describe("Unauthenticated application URL opens Dashboard page", () => {
  test("TC00001", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
    await dashboardPage.openNa();
    await dashboardPage.openNaLink2();
  });
});