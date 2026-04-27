package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Game;
import com.leonbon.esports.service.GameService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/admin/games")
public class AdminGameController {

    @Autowired
    private GameService gameService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("games", gameService.findAll());
        return "admin/games/list";
    }

    @GetMapping("/new")
    public String newGame(Model model) {
        model.addAttribute("game", new Game());
        return "admin/games/form";
    }

    @GetMapping("/{id}/edit")
    public String edit(@PathVariable String id, Model model) {
        Optional<Game> game = gameService.findById(id);
        game.ifPresent(g -> model.addAttribute("game", g));
        return "admin/games/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Game game) {
        gameService.save(game);
        return "redirect:/admin/games";
    }

    @GetMapping("/{id}/delete")
    public String delete(@PathVariable String id) {
        gameService.deleteById(id);
        return "redirect:/admin/games";
    }
}
