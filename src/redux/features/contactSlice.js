// import {createSlice} from "@reduxjs/toolkit";
// import {postData} from "@/fonctions/getData.js"
// import {verifyEmail, verifyFullName} from "@/fonctions/verifierContact.js";
//
// const URL = import.meta.env.VITE_BASE
//
//
// /**
//  * Represents a Contact with fullname, email, and message.
//  * @constructor
//  * @param {string} fullname - The fullname of the contact.
//  * @param {string} email - The email of the contact.
//  * @param {string} message - The message from the contact.
//  */
// class Contact {
// 	/**
// 	 * Create a new Contact.
// 	 * @param {string} fullname - The fullname of the contact.
// 	 * @param {string} email - The email of the contact.
// 	 * @param {string} message - The message from the contact.
// 	 */
// 	constructor(fullname, email, message) {
// 		this.fullname = fullname
// 		this.email = email
// 		this.message = message
// 	}
// }
//
// const initialState = {
// 	fullname: {
// 		value: '',
// 		error: false,
// 		errorMessage: ''
// 	},
// 	email: {
// 		value: '',
// 		error: false,
// 		errorMessage: ''
// 	},
// 	message: {
// 		value: '',
// 		error: false,
// 		errorMessage: 'Veuillez ne pas dèpasser plus de 500 caractères',
//
// 	},
// 	loading: false,
//
// 	sendMessage:{
// 		isSend: false,
// 		errorFormulaire: false,
// 		errorType: '',
// 		message: ''
// 	}
// };
//
// const contactSlice = createSlice({
// 	name: 'contact',
// 	initialState,
// 	reducers: {
// 		setFullname(state, action) {
// 			state.fullname.value = action.payload
// 			if (!verifyFullName(state.fullname.value)) {
// 				state.fullname.error = true
// 				state.fullname.errorMessage = 'Veuillez entrer un nom valide'
// 			}else {
// 				state.fullname.error = false
// 				state.fullname.errorMessage = ''
// 			}
// 			if (state.fullname.value.length > 50) {
// 				state.fullname.error = true
// 				state.fullname.errorMessage = 'Veuillez ne pas dèpasser plus de 50 caractères'
// 			}else{
// 				state.fullname.error = false
// 				state.fullname.errorMessage = ''
// 			}
// 			if (action.payload.length === 0) {
// 				state.fullname.error = false
// 				state.fullname.errorMessage = ''
// 			}
// 		},
// 	}
// });
// export const {setFullname} = contactSlice.actions
// export function postMessage(fullname, email, message) {
//
// 	return (dispatch) => {
// 		const data = new FormData();
// 		data.append('fullname', fullname);
// 		data.append('email', email);
// 		data.append('message', message);
// 		dispatch(setLoading(true))
//
// 		postData(`${URL}/contact/new`,  data)
// 			.then((response) => {
// 				dispatch(setLoading(false))
// 				if(response.status === 201) {
// 					dispatch(setSuccessSend(true))
// 				}
//
// 				setTimeout(() => {
// 					dispatch(resetForm())
// 				},3000)
// 			})
// 			.catch((e) => {
// 				dispatch(setLoading(false))
// 				dispatch(setSuccessSend(false))
// 				dispatch(setLoading(false))
// 			})
// 	}
// }
// export function resetForm() {
// 	return (dispatch) => {
// 		dispatch(setFullname(''))
// 		dispatch(setEmail(""))
// 		dispatch(setErrorEmail(false))
// 		dispatch(setMessage(''))
// 		dispatch(setErrorFullname(false))
// 		dispatch(setErrorMessage(false))
// 		dispatch(setErrorEmailMessage(''))
// 		dispatch(setErrorFullNameMessage(''))
// 		dispatch(setErrorMessageMessage(''))
// 		dispatch(setIsSend(false))
// 	}
// }
//
//
// export const contactReducer = contactSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import getDta, { postData } from "@/fonctions/getData.js";
import { verifyEmail, verifyFullName } from "@/fonctions/verifierContact.js";
import getData from "lodash/_getData.js";

const URL = import.meta.env.VITE_BASE;

const initialState = {
	fullname: { value: '', error: false, errorMessage: '' },
	email: { value: '', error: false, errorMessage: '' },
	message: { value: '', error: false, errorMessage: 'Veuillez ne pas dépasser 500 caractères' },
	loading: false,
	sendMessage: { isSend: false, errorFormulaire: false, errorType: '', message: '' }
};

const contactSlice = createSlice({
	name: 'contact',
	initialState,
	reducers: {
		setFullname(state, action) {
			const value = action.payload;
			state.fullname.value = value;
			
			if (!verifyFullName(value)) {
				state.fullname.error = true;
				state.fullname.errorMessage = 'Veuillez entrer un nom valide';
			} else if (value.length > 50) {
				state.fullname.error = true;
				state.fullname.errorMessage = 'Veuillez ne pas dépasser 50 caractères';
			} else {
				state.fullname.error = false;
				state.fullname.errorMessage = '';
			}
		},
		setEmail(state, action) {
			const value = action.payload;
			state.email.value = value;
			
			if (!verifyEmail(value)) {
				state.email.error = true;
				state.email.errorMessage = 'Veuillez entrer un email valide';
			} else {
				state.email.error = false;
				state.email.errorMessage = '';
			}
		},
		setMessage(state, action) {
			const value = action.payload;
			state.message.value = value;
			
			if (value.length > 500) {
				state.message.error = true;
				state.message.errorMessage = 'Veuillez ne pas dépasser 500 caractères';
			} else {
				state.message.error = false;
				state.message.errorMessage = '';
			}
		},
		setLoading(state, action) {
			state.loading = action.payload;
		},
		setSuccessSend(state, action) {
			state.sendMessage.isSend = action.payload;
			if (action.payload) {
				state.sendMessage.errorFormulaire = false;
				state.sendMessage.errorType = 'success';
				state.sendMessage.message = 'Message envoyé avec succès';
				setTimeout(() => {
					state.sendMessage.isSend = false;
					state.sendMessage.errorFormulaire = false;
					state.sendMessage.errorType = '';
					state.sendMessage.message = '';
				}, 3000);
			}
		},
		setFormError(state, action) {
			state.sendMessage.errorFormulaire = action.payload.error;
			state.sendMessage.errorType = action.payload.errorType;
			state.sendMessage.message = action.payload.message;
		},
		resetForm(state) {
			return initialState;
		}
	}
});

export const { setFullname, setEmail, setMessage, setLoading, setSuccessSend, setFormError, resetForm } = contactSlice.actions;

export function postMessage(fullname, email, message) {
	return  (dispatch) => {
		dispatch(setLoading(true));
		
		const data = new FormData();
		data.append('fullname', fullname);
		data.append('email', email);
		data.append('message', message);

		getDta(`${URL}/contact/new`, 'post', data)
		.then((response) => {
			if (response.status === 201) {
				dispatch(setSuccessSend(true));
			}

			setTimeout(() => {
				dispatch(resetForm())
			},3000)
			dispatch(setLoading(false));
		})
		.catch((e) => {
			dispatch(setLoading(false));
			dispatch(setSuccessSend(false));
			dispatch(setFormError({ error: true, errorType: 'server', message: 'Une erreur est survenue.' }));
		})

	};
}

export const contactReducer = contactSlice.reducer;
