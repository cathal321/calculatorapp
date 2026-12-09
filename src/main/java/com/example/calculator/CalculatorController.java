package com.example.calculator;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CalculatorController {


    public int calc (int a, int b){
        int c;
        c = a + b;

        return c;
    }

    @GetMapping ("/maths")
    public int answer (){
        return calc(40, 30);
    }

}

