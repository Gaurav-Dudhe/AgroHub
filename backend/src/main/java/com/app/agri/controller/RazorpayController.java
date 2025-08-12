package com.app.agri.controller;

import com.app.agri.common.AgriContant;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.json.JSONObject;

import java.util.HashMap;
import java.util.Map;

import okhttp3.OkHttpClient;
import okhttp3.Request;

@RestController
@RequestMapping(AgriContant.API_URI + "/api/payment")
public class RazorpayController {

    @Value("${razorpay.key_id}")
    private String razorpayKeyId;

    @Value("${razorpay.key_secret}")
    private String razorpayKeySecret;

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestBody Map<String, Object> data) throws Exception {
        // safer: handles Integer/Long/Double
        Number n = (Number) data.get("amount");
        int amount = n.intValue(); // rupees

        OkHttpClient client = new OkHttpClient();

        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", amount * 100); // paise
        orderRequest.put("currency", "INR");
        orderRequest.put("payment_capture", 1);

        // Use fully-qualified okhttp types to avoid Spring name clashes
        okhttp3.MediaType json = okhttp3.MediaType.parse("application/json");
        okhttp3.RequestBody body = okhttp3.RequestBody.create(json, orderRequest.toString());

        String credential = okhttp3.Credentials.basic(razorpayKeyId, razorpayKeySecret);

        Request request = new Request.Builder()
                .url("https://api.razorpay.com/v1/orders")
                .post(body)
                .addHeader("Authorization", credential)
                .build();

        try (okhttp3.Response resp = client.newCall(request).execute()) {
            if (!resp.isSuccessful()) {
                return ResponseEntity.status(502).body("Failed to create Razorpay order");
            }
            String responseBody = resp.body().string();
            JSONObject jsonResp = new JSONObject(responseBody);

            Map<String, Object> result = new HashMap<>();
            result.put("orderId", jsonResp.getString("id"));
            result.put("amount", jsonResp.getInt("amount"));
            return ResponseEntity.ok(result);
        }
    }
}
