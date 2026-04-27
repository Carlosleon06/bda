package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Player;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.PlayerService;
import com.leonbon.esports.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/admin/players")
public class AdminPlayerController {

    @Autowired private PlayerService playerService;
    @Autowired private GameService gameService;
    @Autowired private TeamService teamService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("players", playerService.findAll());
        return "admin/players/list";
    }

    @GetMapping("/new")
    public String newPlayer(Model model) {
        model.addAttribute("player", new Player());
        model.addAttribute("games", gameService.findAll());
        model.addAttribute("teams", teamService.findAll());
        return "admin/players/form";
    }

    @GetMapping("/{id}/edit")
    public String edit(@PathVariable String id, Model model) {
        Optional<Player> player = playerService.findById(id);
        if (player.isEmpty()) return "redirect:/admin/players";
        model.addAttribute("player", player.get());
        model.addAttribute("games", gameService.findAll());
        model.addAttribute("teams", teamService.findAll());
        return "admin/players/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Player player) {
        if (player.getId() != null && player.getId().isBlank()) {
            player.setId(null);
        }
        playerService.save(player);
        return "redirect:/admin/players";
    }

    @GetMapping("/{id}/delete")
    public String delete(@PathVariable String id) {
        playerService.deleteById(id);
        return "redirect:/admin/players";
    }
}
