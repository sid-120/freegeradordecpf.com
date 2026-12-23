// CNPJ Utilities - Gerador e Validador de CNPJ
// 100% client-side, no backend dependencies

// Format CNPJ as XX.XXX.XXX/0001-XX
export function formatCNPJ(cnpj: string): string {
	// Remove non-digits
	const digits = cnpj.replace(/\D/g, '');

	if (digits.length !== 14) {
		return cnpj;
	}

	return digits.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5');
}

// Unformat CNPJ to plain digits
export function unformatCNPJ(cnpj: string): string {
	return cnpj.replace(/\D/g, '');
}

// Check if CNPJ is formatted (contains dot, slash and dash)
export function isFormattedCNPJ(cnpj: string): boolean {
	return /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/.test(cnpj);
}

// Calculate first check digit
function calculateFirstDigit(digits: string): number {
	const weight1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
	let sum = 0;

	for (let i = 0; i < 12; i++) {
		sum += parseInt(digits[i]) * weight1[i];
	}

	const remainder = sum % 11;
	return remainder < 2 ? 0 : 11 - remainder;
}

// Calculate second check digit
function calculateSecondDigit(digits: string): number {
	const weight2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
	let sum = 0;

	for (let i = 0; i < 13; i++) {
		sum += parseInt(digits[i]) * weight2[i];
	}

	const remainder = sum % 11;
	return remainder < 2 ? 0 : 11 - remainder;
}

// Generate a valid CNPJ number
export function generateCNPJ(isFilial: boolean = false, filialNumber?: number): string {
	// Generate base digits (8 for company, 4 for branch)
	// First 8 digits: random company identifier
	let digits = '';
	for (let i = 0; i < 8; i++) {
		digits += Math.floor(Math.random() * 10);
	}

	// Add 4 digits for branch (0001 for matriz, random for filial)
	if (isFilial && filialNumber) {
		// Use provided filial number
		digits += filialNumber.toString().padStart(4, '0');
	} else if (isFilial) {
		// Random filial number between 0002 and 9999
		const randomFilial = Math.floor(Math.random() * 9998) + 2;
		digits += randomFilial.toString().padStart(4, '0');
	} else {
		// Matriz (head office)
		digits += '0001';
	}

	// Calculate check digits
	const firstDigit = calculateFirstDigit(digits);
	const secondDigit = calculateSecondDigit(digits + firstDigit);

	return digits + firstDigit + secondDigit;
}

// Generate multiple CNPJ numbers
export function generateCNPJBulk(count: number, isFilial: boolean = false): string[] {
	const results: string[] = [];
	for (let i = 0; i < count; i++) {
		results.push(generateCNPJ(isFilial));
	}
	return results;
}

// Validate CNPJ (returns {valid: boolean, isFilial: boolean, filialNumber?: number})
export function validateCNPJ(cnpj: string): { valid: boolean; isFilial: boolean; filialNumber?: number } {
	// Remove non-digits
	const cleaned = unformatCNPJ(cnpj);

	// Must have exactly 14 digits
	if (cleaned.length !== 14) {
		return { valid: false, isFilial: false };
	}

	// All digits cannot be the same (invalid CNPJ)
	if (/^(\d)\1{13}$/.test(cleaned)) {
		return { valid: false, isFilial: false };
	}

	// Calculate and verify check digits
	const firstDigit = calculateFirstDigit(cleaned);
	const secondDigit = calculateSecondDigit(cleaned + firstDigit);

	const expected = String(firstDigit) + String(secondDigit);
	const actual = cleaned.substring(12, 14);

	if (expected !== actual) {
		return { valid: false, isFilial: false };
	}

	// Determine if it's a filial
	const branchDigits = cleaned.substring(8, 12);
	const isFilial = branchDigits !== '0001';

	return {
		valid: true,
		isFilial,
		filialNumber: isFilial ? parseInt(branchDigits) : undefined,
	};
}

// Check if CNPJ is valid (boolean only)
export function isCNPJValid(cnpj: string): boolean {
	return validateCNPJ(cnpj).valid;
}

// Get branch type
export function getBranchType(cnpj: string): 'Matriz' | 'Filial' | 'Inválido' {
	const result = validateCNPJ(cnpj);
	if (!result.valid) return 'Inválido';
	return result.isFilial ? 'Filial' : 'Matriz';
}

// Export utilities
export default {
	generateCNPJ,
	generateCNPJBulk,
	validateCNPJ,
	isCNPJValid,
	formatCNPJ,
	unformatCNPJ,
	isFormattedCNPJ,
	getBranchType,
};
