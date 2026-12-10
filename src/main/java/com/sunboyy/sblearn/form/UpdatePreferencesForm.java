package com.sunboyy.sblearn.form;

import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public class UpdatePreferencesForm {
    @NotBlank
    @Pattern(regexp = "(en|th)")
    @Getter
    private String language;

    @Getter
    @Setter
    private String username;
}
