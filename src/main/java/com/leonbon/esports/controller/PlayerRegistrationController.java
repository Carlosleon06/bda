package com.leonbon.esports.controller;

import com.leonbon.esports.model.Player;
import com.leonbon.esports.model.User;
import com.leonbon.esports.service.GameService;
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

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Controller
@RequestMapping("/player")
public class PlayerRegistrationController {

    @Autowired private PlayerService playerService;
    @Autowired private GameService gameService;
    @Autowired private UserService userService;

    @GetMapping("/register")
    public String registerForm(@AuthenticationPrincipal UserDetails userDetails, Model model) {
        User user = userService.findByUsername(userDetails.getUsername());
        if (user.getJugadorVinculadoId() != null && !user.getJugadorVinculadoId().isEmpty()) {
            return "redirect:/profile";
        }
        model.addAttribute("games", gameService.findAll());
        model.addAttribute("user", user);
        return "player/register";
    }

    @PostMapping("/register")
    public String register(@AuthenticationPrincipal UserDetails userDetails,
                           @RequestParam String gamertag,
                           @RequestParam String gameId,
                           @RequestParam String gameName,
                           @RequestParam String rol,
                           RedirectAttributes ra) {
        User user = userService.findByUsername(userDetails.getUsername());

        if (user.getJugadorVinculadoId() != null && !user.getJugadorVinculadoId().isEmpty()) {
            ra.addFlashAttribute("error", "Ya tienes un perfil de jugador vinculado.");
            return "redirect:/profile";
        }

        if (playerService.findByGamertag(gamertag) != null) {
            ra.addFlashAttribute("error", "El gamertag ya est\u00e1 en uso.");
            return "redirect:/player/register";
        }

        Player player = new Player();
        player.setGamertag(gamertag);
        player.setNombreReal(user.getNombre());
        player.setEmail(user.getEmail());
        player.setRol(rol);
        player.setPais(user.getPais());
        player.setRangoActual("Sin rango");
        player.setFechaRegistro(new Date());
        player.setActivo(true);

        Map<String, Object> juegoPrincipal = new HashMap<>();
        juegoPrincipal.put("game_id", gameId);
        juegoPrincipal.put("nombre", gameName);
        player.setJuegoPrincipal(juegoPrincipal);

        Player saved = playerService.save(player);

        user.setJugadorVinculadoId(saved.getId());
        userService.save(user);

        ra.addFlashAttribute("success", "Perfil de jugador creado exitosamente como " + gamertag);
        return "redirect:/profile";
    }
}
