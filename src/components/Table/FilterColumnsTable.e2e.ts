import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
	await page.goto("/table");
});

test("combines column filters and keeps them when sorting", async ({ page }) => {
	const section = page.getByLabel("filter columns");
	const rows = section.locator("tds-table-body-row");

	await section.getByRole("button", { name: "Filter Truck type" }).click();
	await section.getByRole("checkbox", { name: "L-series" }).check();
	await expect(rows).toHaveCount(2);
	await section.getByRole("button", { name: "Filter Truck type" }).click();

	await section.getByRole("button", { name: "Filter Country" }).click();
	await section.getByRole("checkbox", { name: "Greece" }).check();
	await expect(rows).toHaveCount(1);
	await expect(rows.first()).toContainText("Sheryl Nielsen");
	await section.getByRole("button", { name: "Clear all" }).click();
	await expect(rows).toHaveCount(2);
	await section.getByRole("button", { name: "Filter Country" }).click();

	await section.getByRole("button", { name: "Mileage" }).click();
	await expect(rows.locator('tds-body-cell[cell-key="mileage"]')).toHaveText(["123987", "365784"]);
	await section.getByRole("button", { name: "Mileage" }).click();
	await expect(rows.locator('tds-body-cell[cell-key="mileage"]')).toHaveText(["365784", "123987"]);

	await section.getByRole("button", { name: "Sort Truck type" }).click();
	await expect(rows).toHaveCount(2);
	await section.getByRole("button", { name: "Filter Truck type" }).click();
	await section.getByRole("button", { name: "Clear all" }).click();
	await expect(rows).toHaveCount(7);
	await expect(rows.locator('tds-body-cell[cell-key="truck"]')).toHaveText([
		"G-series",
		"G-series",
		"L-series",
		"L-series",
		"P-series",
		"R-series",
		"S-series",
	]);
});

test("shows an empty state and restores rows when a filter is cleared", async ({ page }) => {
	const section = page.getByLabel("filter columns");
	const rows = section.locator("tds-table-body-row");

	await section.getByRole("button", { name: "Filter Truck type" }).click();
	await section.getByRole("checkbox", { name: "L-series" }).check();
	await section.getByRole("button", { name: "Filter Truck type" }).click();
	await section.getByRole("button", { name: "Filter Country" }).click();
	await section.getByRole("checkbox", { name: "Sweden" }).check();
	await expect(rows).toHaveCount(0);
	await expect(section.getByText("No vehicles match the selected filters.")).toBeVisible();
	await section.getByRole("button", { name: "Clear all" }).click();
	await expect(rows).toHaveCount(2);
});

test("searches filter options and selects all options, including hidden ones", async ({ page }) => {
	const section = page.getByLabel("filter columns");
	const rows = section.locator("tds-table-body-row");

	await section.getByRole("button", { name: "Filter Truck type" }).click();
	await section.getByRole("textbox", { name: "Search filter options" }).fill("L-series");
	await expect(section.getByRole("checkbox", { name: "G-series" })).toHaveCount(0);
	await section.getByRole("button", { name: "Select all" }).click();
	await expect(rows).toHaveCount(7);
	await section.getByRole("textbox", { name: "Search filter options" }).clear();
	await expect(section.getByRole("checkbox", { name: "G-series" })).toBeChecked();
	await section.getByRole("checkbox", { name: "L-series" }).uncheck();
	await expect(rows).toHaveCount(5);
});
