package com.avindu.mediqueueapi.service.impl;

import com.avindu.mediqueueapi.model.Patient;

import java.util.LinkedList;

public class PatientListImplService {

    private final LinkedList<Patient> patientList = new LinkedList<>();

    public LinkedList<Patient> getPatientList() {
        return patientList;
    }

}
