package com.avindu.mediqueueapi.dto;

import com.avindu.mediqueueapi.enums.SeverityLevel;
import lombok.Data;

@Data
public class PatientRequest {

    String name;
    int age;
    SeverityLevel severityLevel;

}
