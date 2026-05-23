package com.example.educonnect.dto.request;

import com.example.educonnect.enums.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter @Setter
public class ApplicationStatusRequest {
    @NotNull
    private ApplicationStatus status;
}
