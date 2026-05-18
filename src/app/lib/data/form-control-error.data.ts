import { FormControlErrorMap } from '@definitions/forms/form-control-error-map.definition'

export const FORM_CONTROL_ERROR_MAP_DATA: FormControlErrorMap = {
	// Angular validations
	required: 'Este campo es obligatorio',
	email: 'Ingresa un email válido',
	minlength: 'Cantidad de caracteres es menor al permitido',
	maxlength: 'Cantidad de caracteres es mayor al permitido',
	min: 'El número ingresado es menor al permitido',
	max: 'El número ingresado es mayor al permitido',
	pattern: 'Formato incorrecto',
	// Custom validations
	numeric: 'Ingresa solo números',
	alphanumeric: 'Ingresa solo números y letras',
	noSpaces: 'Sin espacios',
	lowerCaseRequired: 'Incluye al menos una letra minúscula',
	upperCaseRequired: 'Incluye al menos una letra mayúscula',
	numberRequired: 'Incluye al menos un número',
	specialCharRequired: 'Incluye al menos un carácter especial',
	passwordMismatch: 'Las contraseñas no coinciden',
	usernameAlreadyExists: 'Este usuario ya está registrado',
}
