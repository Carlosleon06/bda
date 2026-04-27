package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.User;
import com.leonbon.esports.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Optional;

@Controller
@RequestMapping("/admin/users")
public class AdminUserController {

    @Autowired
    private UserService userService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("users", userService.findAll());
        return "admin/users/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<User> user = userService.findById(id);
        user.ifPresent(u -> model.addAttribute("user", u));
        return "admin/users/detail";
    }

    @PostMapping("/{id}/toggle-active")
    public String toggleActive(@PathVariable String id, RedirectAttributes ra) {
        userService.toggleActive(id);
        ra.addFlashAttribute("success", "Estado del usuario actualizado.");
        return "redirect:/admin/users";
    }

    @PostMapping("/{id}/change-role")
    public String changeRole(@PathVariable String id, @RequestParam String rol, RedirectAttributes ra) {
        userService.changeRole(id, rol);
        ra.addFlashAttribute("success", "Rol del usuario actualizado a: " + rol);
        return "redirect:/admin/users";
    }

    @PostMapping("/{id}/add-coins")
    public String addCoins(@PathVariable String id, @RequestParam int cantidad, RedirectAttributes ra) {
        userService.addCoins(id, cantidad);
        ra.addFlashAttribute("success", "+" + cantidad + " monedas agregadas al usuario.");
        return "redirect:/admin/users/" + id;
    }
}
