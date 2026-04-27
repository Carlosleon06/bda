package com.leonbon.esports.controller;

import com.leonbon.esports.model.Team;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/teams")
public class TeamController {

    @Autowired
    private TeamService teamService;

    @Autowired
    private GameService gameService;

    @GetMapping
    public String list(@RequestParam(required = false) String gameId, Model model) {
        if (gameId != null && !gameId.isEmpty()) {
            model.addAttribute("teams", teamService.findByGameId(gameId));
            model.addAttribute("selectedGameId", gameId);
        } else {
            model.addAttribute("teams", teamService.findAll());
        }
        model.addAttribute("games", gameService.findAll());
        return "teams/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Team> team = teamService.findById(id);
        team.ifPresent(t -> model.addAttribute("team", t));
        return "teams/detail";
    }
}
