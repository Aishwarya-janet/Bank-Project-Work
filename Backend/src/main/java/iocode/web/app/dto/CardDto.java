package iocode.web.app.dto;

import lombok.Data;

@Data
public class CardDto {

    private Long accountNumber;
    private String cardNumber;   // ✅ FIXED (String)
    private String pin;
    private Double amount;

}