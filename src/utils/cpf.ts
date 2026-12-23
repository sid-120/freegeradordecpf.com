// CPF Utilities - Gerador e Validador de CPF
// 100% client-side, no backend dependencies

// Brazilian states mapping for CPF (9th digit = state)
export const STATE_MAP: Record<string, string> = {
	'0': 'RS',      // Rio Grande do Sul
	'1': 'DF',      // Distrito Federal
	'2': 'SP',      // São Paulo
	'3': 'MG',      // Minas Gerais
	'4': 'RJ',      // Rio de Janeiro
	'5': 'ES',      // Espírito Santo
	'6': 'PR',      // Paraná
	'7': 'SC',      // Santa Catarina
	'8': 'GO',      // Goiás
	'9': 'MT',      // Mato Grosso
};

export const STATE_NAME_MAP: Record<string, string> = {
	'0': 'Rio Grande do Sul',
	'1': 'Distrito Federal',
	'2': 'São Paulo',
	'3': 'Minas Gerais',
	'4': 'Rio de Janeiro',
	'5': 'Espírito Santo',
	'6': 'Paraná',
	'7': 'Santa Catarina',
	'8': 'Goiás',
	'9': 'Mato Grosso',
};

// Format CPF as XXX.XXX.XXX-XX
export function formatCPF(cpf: string): string {
	// Remove non-digits
	const digits = cpf.replace(/\D/g, '');

	if (digits.length !== 11) {
		return cpf;
	}

	return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

// Unformat CPF to plain digits
export function unformatCPF(cpf: string): string {
	return cpf.replace(/\D/g, '');
}

// Check if CPF is formatted (contains dots and dash)
export function isFormattedCPF(cpf: string): boolean {
	return /\d{3}\.\d{3}\.\d{3}-\d{2}/.test(cpf);
}

// Calculate first check digit
function calculateFirstDigit(digits: string): number {
	let sum = 0;
	for (let i = 0; i < 9; i++) {
		sum += parseInt(digits[i]) * (10 - i);
	}
	const remainder = sum % 11;
	return remainder < 2 ? 0 : 11 - remainder;
}

// Calculate second check digit
function calculateSecondDigit(digits: string): number {
	let sum = 0;
	for (let i = 0; i < 10; i++) {
		sum += parseInt(digits[i]) * (11 - i);
	}
	const remainder = sum % 11;
	return remainder < 2 ? 0 : 11 - remainder;
}

// Generate a valid CPF number
export function generateCPF(state?: string): string {
	// Generate 9 random digits
	let digits = '';
	for (let i = 0; i < 9; i++) {
		digits += Math.floor(Math.random() * 10);
	}

	// If state is specified, set the 9th digit accordingly
	if (state) {
		const stateDigit = Object.entries(STATE_MAP).find(([digit, stateCode]) => stateCode === state)?.[0];
		if (stateDigit) {
			digits = digits.slice(0, 8) + stateDigit;
		}
	}

	// Calculate check digits
	const firstDigit = calculateFirstDigit(digits);
	const secondDigit = calculateSecondDigit(digits + firstDigit);

	return digits + firstDigit + secondDigit;
}

// Generate multiple CPF numbers
export function generateCPFBulk(count: number, state?: string): string[] {
	const results: string[] = [];
	for (let i = 0; i < count; i++) {
		results.push(generateCPF(state));
	}
	return results;
}

// Validate CPF (returns {valid: boolean, state?: string})
export function validateCPF(cpf: string): { valid: boolean; state?: string } {
	// Remove non-digits
	const cleaned = unformatCPF(cpf);

	// Must have exactly 11 digits
	if (cleaned.length !== 11) {
		return { valid: false };
	}

	// All digits cannot be the same (invalid CPF)
	if (/^(\d)\1{10}$/.test(cleaned)) {
		return { valid: false };
	}

	// Calculate and verify check digits
	const firstDigit = calculateFirstDigit(cleaned);
	const secondDigit = calculateSecondDigit(cleaned + firstDigit);

	const expected = String(firstDigit) + String(secondDigit);
	const actual = cleaned.substring(9, 11);

	if (expected !== actual) {
		return { valid: false };
	}

	// Return state info if valid
	const stateDigit = cleaned[8];
	return {
		valid: true,
		state: STATE_MAP[stateDigit],
		stateName: STATE_NAME_MAP[stateDigit],
	};
}

// Check if CPF is valid (boolean only)
export function isCPFValid(cpf: string): boolean {
	return validateCPF(cpf).valid;
}

// Export utilities
export default {
	generateCPF,
	generateCPFBulk,
	validateCPF,
	isCPFValid,
	formatCPF,
	unformatCPF,
	isFormattedCPF,
	STATE_MAP,
	STATE_NAME_MAP,
};
