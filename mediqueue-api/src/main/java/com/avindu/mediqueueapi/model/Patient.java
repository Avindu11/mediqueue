package com.avindu.mediqueueapi.model;

import com.avindu.mediqueueapi.enums.SeverityLevel;
import com.avindu.mediqueueapi.util.Generate;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalTime;

@Data
public class Patient {

    int id;
    String name;
    int age;
    SeverityLevel severityLevel;
    LocalTime arrivalTime;
    int position;

    public Patient(String name, int age, SeverityLevel severityLevel) {
        this.id = Generate.getPatientNumber();
        this.name = name;
        this.age = age;
        this.severityLevel = severityLevel;
        this.arrivalTime = LocalTime.now();
    }

}
