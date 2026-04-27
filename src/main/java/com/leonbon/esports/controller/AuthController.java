package com.leonbon.esports.controller;

import com.leonbon.esports.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
public class AuthController {

    @Autowired
    private UserService userService;

    @GetMapping("/login")
    public String login() {
        return "auth/login";
    }

    @GetMapping("/register")
    public String registerForm() {
        return "auth/register";
    }

    @PostMapping("/register")
    public String register(@RequestParam String username,
                           @RequestParam String email,
                           @RequestParam String password,
                           @RequestParam String nombre,
                           @RequestParam String pais,
                           RedirectAttributes redirectAttributes) {
        if (userService.findByUsername(username) != null) {
            redirectAttributes.addFlashAttribute("error", "El nombre de usuario ya existe.");
            return "redirect:/register";
        }
        if (userService.findByEmail(email) != null) {
            redirectAttributes.addFlashAttribute("error", "El email ya est\u00e1 registrado.");
            return "redirect:/register";
        }
        if (password.length() < 4) {
            redirectAttributes.addFlashAttribute("error", "La contrase\u00f1a debe tener al menos 4 caracteres.");
            return "redirect:/register";
        }

        userService.registerUser(username, email, password, nombre, pais);
        redirectAttributes.addFlashAttribute("success", "Cuenta creada exitosamente. Inicia sesi\u00f3n.");
        return "redirect:/login";
    }
}
