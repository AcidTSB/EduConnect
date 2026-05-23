package com.example.educonnect.dto.request;

import com.example.educonnect.enums.Role;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class RegisterRequest {
    @Email @NotBlank
    private String email;
    @NotBlank @Size(min = 6)
    private String password;
    @NotNull
    private Role role;
}
