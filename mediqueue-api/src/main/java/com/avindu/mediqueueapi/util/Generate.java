package com.avindu.mediqueueapi.util;

import java.util.Random;

public class Generate {

    private static final Random random = new Random();
    private static int patientNo = 1;

    public static int integerID() {

        return random.nextInt();
    }

    public static int getPatientNumber() {

        return patientNo++;

    }

}
