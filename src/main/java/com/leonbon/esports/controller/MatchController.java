package com.leonbon.esports.controller;

import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.MatchService;
import com.leonbon.esports.service.TournamentService;
import com.leonbon.esports.model.Match;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/matches")
public class MatchController {

    @Autowired
    private MatchService matchService;

    @Autowired
    private TournamentService tournamentService;

    @Autowired
    private GameService gameService;

    @GetMapping
    public String list(@RequestParam(required = false) String gameId, Model model) {
        if (gameId != null && !gameId.isEmpty()) {
            model.addAttribute("matches", matchService.findByGameId(gameId));
            model.addAttribute("selectedGameId", gameId);
        } else {
            model.addAttribute("matches", matchService.findAll());
        }
        model.addAttribute("games", gameService.findAll());
        model.addAttribute("tournaments", tournamentService.findAll());
        return "matches/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Match> match = matchService.findById(id);
        match.ifPresent(m -> model.addAttribute("match", m));
        return "matches/detail";
    }
}
