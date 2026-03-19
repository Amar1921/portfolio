export function isValidFullName(fullName) {
	// Regex to match a full name (first name and last name) with basic validation
	const fullNameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)+$/;
	return fullNameRegex.test(fullName);
}

export 	function verifyEmail(value) {
	
	let reg = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/
	
	return reg.test(value)
}
export 	function verifyFullName(value) {
	let reg = /^[a-zA-Zàâéèëêïîôùüç -]{1,60}$/
	return reg.test(value)
}