import * as fs from 'fs';
import { parse } from 'csv-parse/sync';
import * as XLSX from 'xlsx';

export class DataProvider {

	/**
	 * Read a JSON file and return parsed data.
	 */
	static readJson(filePath: string) {
		const fileContents = fs.readFileSync(filePath, 'utf8');
		return JSON.parse(fileContents);
	}

	/**
	 * Read a CSV file and return parsed data.
	 */
	static readCsv(filePath: string) {
		const fileContents = fs.readFileSync(filePath);
		return parse(fileContents, {
			columns: true,
			skip_empty_lines: true
		}) as any[];
	}

	/**
	 * Read an Excel file and return data from the first worksheet.
	 */
	static readExcel(filePath: string) {
		const workbook = XLSX.readFile(filePath);
		const sheetName = workbook.SheetNames[0];
		const worksheet = workbook.Sheets[sheetName];
		return XLSX.utils.sheet_to_json(worksheet, { header: 1 });
	}
}