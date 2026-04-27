package com.leonbon.esports.controller;

import com.leonbon.esports.model.Player;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.PlayerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/players")
public class PlayerController {

    @Autowired
    private PlayerService playerService;

    @Autowired
    private GameService gameService;

    @GetMapping
    public String list(@RequestParam(required = false) String gameId, Model model) {
        if (gameId != null && !gameId.isEmpty()) {
            model.addAttribute("players", playerService.findByGameId(gameId));
            model.addAttribute("selectedGameId", gameId);
        } else {
            model.addAttribute("players", playerService.findAll());
        }
        model.addAttribute("games", gameService.findAll());
        return "players/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Player> player = playerService.findById(id);
        player.ifPresent(p -> model.addAttribute("player", p));
        return "players/detail";
    }
}
