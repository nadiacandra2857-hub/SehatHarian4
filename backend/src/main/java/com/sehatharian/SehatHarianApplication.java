package com.sehatharian;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SehatHarianApplication {

    public static void main(String[] args) {
        SpringApplication.run(SehatHarianApplication.class, args);
    }
}
