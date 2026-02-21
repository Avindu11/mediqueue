package com.avindu.mediqueueapi.service;

import com.avindu.mediqueueapi.dto.PatientRequest;
import com.avindu.mediqueueapi.dto.PatientResponse;
import com.avindu.mediqueueapi.enums.SeverityLevel;
import com.avindu.mediqueueapi.exceptions.PatientAlreadyExistsException;
import com.avindu.mediqueueapi.exceptions.PatientNotFoundException;
import com.avindu.mediqueueapi.model.Patient;
import org.springframework.stereotype.Service;

import java.time.LocalTime;
import java.util.LinkedList;

@Service
public class PatientListService {

    private final LinkedList<Patient> patientList = new LinkedList<>();

    public LinkedList<Patient> addNewPatient(PatientRequest newPatient) {

        int size = patientList.size();

        Patient patient = new Patient(
                newPatient.getName(),
                newPatient.getAge(),
                newPatient.getSeverityLevel()
        );

        if (size == 0) {

            patient.setPosition(size);
            patientList.addFirst(patient);

        } else {

            for (Patient existingPatient : patientList) {
                if (existingPatient.getName().equalsIgnoreCase(patient.getName())) {
                    throw new PatientAlreadyExistsException("Patient with name: " + patient.getName() + " already exists");
                }
            }

            if (newPatient.getSeverityLevel() == SeverityLevel.CRITICAL) {

                patient.setPosition(0);
                patientList.addFirst(patient);

            } else {

                patient.setPosition(size);
                patientList.addLast(patient);

            }

        }

        return patientList;

    }

    public LinkedList<Patient> getPatientList() {
        return patientList;
    }

    public PatientResponse searchPatient(String patientName) {

        PatientResponse response = null;

        for (Patient currPatient : patientList) {

            if (currPatient.getName().equalsIgnoreCase(patientName)) {

                response = new PatientResponse(
                        currPatient.getId(),
                        currPatient.getName(),
                        currPatient.getPosition(),
                        currPatient.getSeverityLevel()
                );

                return response;

            }

        }

        throw new PatientNotFoundException("No Patient Found");

    }

    public LinkedList<Patient> patientLeaves(int positionInQueue) {

        patientList.remove(positionInQueue);
        return patientList;

    }

    public PatientResponse getNextPatient() {

        Patient patient = patientList.getFirst();
        return new PatientResponse(
                patient.getId(),
                patient.getName(),
                patient.getPosition(),
                patient.getSeverityLevel()
        );

    }

    public PatientResponse getLastPatient() {

        Patient patient = patientList.getLast();
        return new PatientResponse(
                patient.getId(),
                patient.getName(),
                patient.getPosition(),
                patient.getSeverityLevel()
        );

    }

    public LinkedList<Patient> proceedPatient() {

        patientList.removeFirst();
        return patientList;

    }

}
