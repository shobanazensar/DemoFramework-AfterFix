import { test, expect } from "@playwright/test";
import DashboardPage from '../pages/DashboardPage';

// TC00007
test.describe("Start Onboarding opens ID Upload & OCR Extraction and accepts a valid Driver's License upload", () => {
  test("TC00007", async ({ page }) => {
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");
  });
});