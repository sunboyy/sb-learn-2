package com.sunboyy.sblearn.form;

import lombok.Getter;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

@Getter
public class ChangeAllowSelfRegistrationForm {
    @Min(value = 0)
    @Max(value = 1)
    private short allowSelfRegistration;
}
