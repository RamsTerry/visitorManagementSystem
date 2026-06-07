package com.visitor.management.system.service;

public interface QRCodeService {
    String generateQRCode(
            String qrContent,
            String fileName);
}
