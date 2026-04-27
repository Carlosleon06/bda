package com.leonbon.esports.controller;

import com.leonbon.esports.model.Game;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.PlayerService;
import com.leonbon.esports.service.TeamService;
import com.leonbon.esports.service.TournamentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Controller
public class HomeController {

    @Autowired
    private GameService gameService;

    @Autowired
    private PlayerService playerService;

    @Autowired
    private TeamService teamService;

    @Autowired
    private TournamentService tournamentService;

    @GetMapping("/")
    public String index(Model model) {
        List<Game> allGames = gameService.findAll();
        model.addAttribute("totalGames", allGames.size());
        model.addAttribute("totalPlayers", playerService.findAll().size());
        model.addAttribute("totalTeams", teamService.findAll().size());
        model.addAttribute("totalTournaments", tournamentService.findAll().size());

        Map<String, List<Game>> gamesByCategory = allGames.stream()
                .collect(Collectors.groupingBy(
                        g -> g.getCategoria() != null ? g.getCategoria() : "Otros",
                        LinkedHashMap::new,
                        Collectors.toList()
                ));
        model.addAttribute("gamesByCategory", gamesByCategory);
        return "index";
    }
}
