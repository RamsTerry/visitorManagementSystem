package com.visitor.management.system.service;

import java.io.File;

import org.springframework.stereotype.Service;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.qrcode.QRCodeWriter;

@Service
public class QRCodeServiceImpl implements QRCodeService {

    private static final String QR_FOLDER =
            "uploads/qrcodes/";

    @Override
    public String generateQRCode(
            String qrContent,
            String fileName) {

        try {

            File folder =
                    new File(QR_FOLDER);

            if (!folder.exists()) {
                folder.mkdirs();
            }

            String path =
                    QR_FOLDER
                            + fileName
                            + ".png";

            QRCodeWriter writer =
                    new QRCodeWriter();

            var matrix =
                    writer.encode(
                            qrContent,
                            BarcodeFormat.QR_CODE,
                            300,
                            300);

            MatrixToImageWriter
                    .writeToPath(
                            matrix,
                            "PNG",
                            new File(path).toPath());

            return path;

        } catch (Exception e) {

            throw new RuntimeException(
                    "Failed to generate QR Code",
                    e);
        }
    }	
}
