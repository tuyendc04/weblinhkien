package com.shop.webbanhang.controller;

import com.shop.webbanhang.service.ChatService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:3000")
public class ChatController {

    @Autowired
    private ChatService chatService;

    @PostMapping
    public String chat(@RequestBody Map<String, String> data) {
        String message = data.get("message");
        return chatService.reply(message);
    }
}