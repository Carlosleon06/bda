package com.leonbon.esports.controller;

import com.leonbon.esports.model.Tournament;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.TournamentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/tournaments")
public class TournamentController {

    @Autowired
    private TournamentService tournamentService;

    @Autowired
    private GameService gameService;

    @GetMapping
    public String list(@RequestParam(required = false) String gameId, Model model) {
        if (gameId != null && !gameId.isEmpty()) {
            model.addAttribute("tournaments", tournamentService.findByGameId(gameId));
            model.addAttribute("selectedGameId", gameId);
        } else {
            model.addAttribute("tournaments", tournamentService.findAll());
        }
        model.addAttribute("games", gameService.findAll());
        return "tournaments/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Tournament> tournament = tournamentService.findById(id);
        if (tournament.isEmpty()) {
            return "redirect:/tournaments";
        }
        model.addAttribute("tournament", tournament.get());
        return "tournaments/detail";
    }
}
