package com.avindu.mediqueueapi.controller;

import com.avindu.mediqueueapi.dto.PatientRequest;
import com.avindu.mediqueueapi.dto.PatientResponse;
import com.avindu.mediqueueapi.model.Patient;
import com.avindu.mediqueueapi.service.PatientListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedList;
import java.util.List;

@RestController
@RequestMapping("/patients")
public class PatientListController {

    @Autowired
    PatientListService service;

    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {

        List<Patient> patients = service.getPatientList();
        return ResponseEntity.ok(patients);

    }

    @GetMapping("/next-patient")
    public ResponseEntity<PatientResponse> getNextPatient() {

        PatientResponse response = service.getNextPatient();
        return ResponseEntity.ok(response);

    }

    @GetMapping("/last-patient")
    public ResponseEntity<PatientResponse> getLastPatient() {

        PatientResponse response = service.getLastPatient();
        return ResponseEntity.ok(response);

    }

    @GetMapping("/search/{patientName}")
    public ResponseEntity<PatientResponse> searchPatient(@PathVariable String patientName) {

        PatientResponse response = service.searchPatient(patientName);
        return ResponseEntity.ok(response);

    }

    @PostMapping("/add-patient")
    public ResponseEntity<List<Patient>> addNewPatient(@RequestBody PatientRequest newPatient) {

        LinkedList<Patient> patients = service.addNewPatient(newPatient);
        return ResponseEntity.ok(patients);

    }

    @DeleteMapping("/proceed-next-patient")
    public ResponseEntity<List<Patient>> proceedNextPatient () {

        LinkedList<Patient> patients = service.proceedPatient();
        return ResponseEntity.ok(patients);

    }

    @DeleteMapping("/leaves/{positionInQueue}")
    public ResponseEntity<List<Patient>> patientLeaves (@PathVariable int positionInQueue) {

        LinkedList<Patient> patients = service.patientLeaves(positionInQueue);
        return ResponseEntity.ok(patients);

    }

}
