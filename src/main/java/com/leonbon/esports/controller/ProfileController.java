package com.leonbon.esports.controller;

import com.leonbon.esports.model.Player;
import com.leonbon.esports.model.User;
import com.leonbon.esports.service.BetService;
import com.leonbon.esports.service.PlayerService;
import com.leonbon.esports.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

@Controller
@RequestMapping("/profile")
public class ProfileController {

    @Autowired private UserService userService;
    @Autowired private BetService betService;
    @Autowired private PlayerService playerService;

    @GetMapping
    public String view(@AuthenticationPrincipal UserDetails userDetails, Model model) {
        User user = userService.findByUsername(userDetails.getUsername());
        model.addAttribute("user", user);
        model.addAttribute("balance", userService.getBalance(user.getId()));
        model.addAttribute("recentBets", betService.findByUsuarioId(user.getId()));

        if (user.getJugadorVinculadoId() != null && !user.getJugadorVinculadoId().isEmpty()) {
            playerService.findById(user.getJugadorVinculadoId())
                    .ifPresent(p -> model.addAttribute("linkedPlayer", p));
        }
        return "profile/view";
    }

    @GetMapping("/edit")
    public String editForm(@AuthenticationPrincipal UserDetails userDetails, Model model) {
        User user = userService.findByUsername(userDetails.getUsername());
        model.addAttribute("user", user);
        return "profile/edit";
    }

    @PostMapping("/edit")
    public String editSave(@AuthenticationPrincipal UserDetails userDetails,
                           @RequestParam String nombre,
                           @RequestParam String email,
                           @RequestParam String pais,
                           RedirectAttributes ra) {
        User user = userService.findByUsername(userDetails.getUsername());
        user.setNombre(nombre);
        user.setEmail(email);
        user.setPais(pais);
        userService.save(user);
        ra.addFlashAttribute("success", "Perfil actualizado correctamente.");
        return "redirect:/profile";
    }
}
