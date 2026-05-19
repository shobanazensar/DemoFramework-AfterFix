import { test, expect } from "@playwright/test";
import path from "path";
import DashboardPage from '../pages/DashboardPage';

// TC00014
test.describe("Valid ID upload transitions from Processing to Extracted and populates Name, Date of Birth, and ID Number", () => {
  test("TC00014", async ({ page }) => {
    test.setTimeout(120000); // Allow extra time for OCR processing

    const dashboardPage = new DashboardPage(page);
    const idFilePath = path.join(__dirname, '../testdata/ID Sample.png');

    // Step 1: Open the application URL
    await dashboardPage.goto("https://digital-onboarding-fe.bravesky-d9f9eeb7.eastus2.azurecontainerapps.io/");

    // Step 2: Click the "New Onboarding" menu link
    await dashboardPage.openNaLink2();

    // Step 3: Click "Start Onboarding" button
    await dashboardPage.clickStartOnboarding();

    // Step 4: Upload the dummy ID file (Driver's License)
    await dashboardPage.uploadPrimaryID(idFilePath);

    // Step 5: Wait for status to transition from "Processing" to "Extracted"
    await dashboardPage.waitForStatusExtracted(90000);

    // Step 6: Assert OCR values (Name, Date of Birth, ID Number) are populated
    await dashboardPage.expectOCRFieldsPopulated();
  });
});