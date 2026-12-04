import { useState } from "react";
import {
	TdsBodyCell,
	TdsHeaderCell,
	TdsTable,
	TdsTableBody,
	TdsTableBodyRow,
	TdsTableHeader,
	TdsTableToolbar,
} from "@scania/tegel-react";
import exampleData from "./example-data.json";

type FilterKey = "truck" | "country";
type SortKey = "truck" | "mileage";

const filterOptions = (key: FilterKey) =>
	[...new Set(exampleData.map((row) => row[key]))]
		.sort((a, b) => a.localeCompare(b))
		.map((value) => ({ value, label: value }));

const truckOptions = filterOptions("truck");
const countryOptions = filterOptions("country");

const FilterColumnsTable = () => {
	const [filters, setFilters] = useState<Record<FilterKey, string[]>>({
		truck: [],
		country: [],
	});
	const [sort, setSort] = useState<{ key: SortKey; direction: "asc" | "desc" }>();

	const rows = exampleData
		.filter((row) =>
			(["truck", "country"] as const).every(
				(key) => filters[key].length === 0 || filters[key].includes(row[key]),
			),
		)
		.sort((a, b) => {
			if (!sort) return 0;
			const comparison =
				sort.key === "mileage" ? a.mileage - b.mileage : a.truck.localeCompare(b.truck);
			return sort.direction === "asc" ? comparison : -comparison;
		});

	const handleFilter = (
		key: FilterKey,
		event: CustomEvent<{ selectedValues: string[] }> & { target: HTMLTdsHeaderCellElement },
	) => {
		// The filter menu reads the controlled value again before the event returns.
		event.target.filterValues = event.detail.selectedValues;
		setFilters((current) => ({ ...current, [key]: event.detail.selectedValues }));
	};

	const handleSort = (key: SortKey, event: CustomEvent<{ sortingDirection: "asc" | "desc" }>) => {
		event.preventDefault();
		setSort({ key, direction: event.detail.sortingDirection });
	};

	return (
		<TdsTable tableId="filter-columns-table" noMinWidth responsive>
			<TdsTableToolbar tableTitle="Fleet" />
			<TdsTableHeader>
				<TdsHeaderCell cellKey="driver" cellValue="Driver name" />
				<TdsHeaderCell
					cellKey="truck"
					cellValue="Truck type"
					filterable
					sortable
					filterOptions={truckOptions}
					filterValues={filters.truck}
					onTdsFilter={(event) => handleFilter("truck", event)}
					onTdsSort={(event) => handleSort("truck", event)}
				/>
				<TdsHeaderCell
					cellKey="country"
					cellValue="Country"
					filterable
					filterOptions={countryOptions}
					filterValues={filters.country}
					onTdsFilter={(event) => handleFilter("country", event)}
				/>
				<TdsHeaderCell
					cellKey="mileage"
					cellValue="Mileage"
					textAlign="right"
					sortable
					onTdsSort={(event) => handleSort("mileage", event)}
				/>
			</TdsTableHeader>
			<TdsTableBody emptyState={rows.length ? "none" : "no-filtered-data"}>
				<div slot="no-filtered-data">No vehicles match the selected filters.</div>
				{rows.map((row) => (
					<TdsTableBodyRow key={row.id}>
						<TdsBodyCell cellKey="driver">{row.driver}</TdsBodyCell>
						<TdsBodyCell cellKey="truck">{row.truck}</TdsBodyCell>
						<TdsBodyCell cellKey="country">{row.country}</TdsBodyCell>
						<TdsBodyCell cellKey="mileage" textAlign="right">
							{row.mileage}
						</TdsBodyCell>
					</TdsTableBodyRow>
				))}
			</TdsTableBody>
		</TdsTable>
	);
};

export default FilterColumnsTable;
