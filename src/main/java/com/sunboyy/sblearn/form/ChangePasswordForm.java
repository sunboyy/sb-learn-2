package com.sunboyy.sblearn.form;

import lombok.Getter;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Getter
public class ChangePasswordForm {
    @NotBlank
    private String currentPassword;

    @Size(min = 6)
    private String newPassword;
}
