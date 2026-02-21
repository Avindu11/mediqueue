import api from "./axios"

export const fetchPatients = async () => {
    const response = await api.get('');
    return response;
}

export const addPatient = async (patient) => {
    const response = await api.post('/add-patient', patient);
    return response;
}

export const patientLeave = async (queuePosition) => {
    const response = await api.delete(`/leaves/${queuePosition}`);
    return response;
}

export const searchPatient = async (searchTerm) => {
    const response = await api.get(`/search/${searchTerm}`);
    return response;
}

export const getNextPatient = async () => {
    const response = await api.get('/next-patient');
    return response;
}

export const getLastPatient = async () => {
    const response = await api.get('/last-patient');
    return response;
}

export const proceedNextPatient = async () => {
    const response = await api.delete('/proceed-next-patient');
    return response;
}