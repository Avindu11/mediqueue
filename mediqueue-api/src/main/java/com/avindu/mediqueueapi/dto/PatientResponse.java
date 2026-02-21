package com.avindu.mediqueueapi.dto;

import com.avindu.mediqueueapi.enums.SeverityLevel;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PatientResponse {

    int id;
    String name;
    int positionInQueue;
    SeverityLevel severityLevel;

}
