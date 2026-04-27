package com.leonbon.esports.controller;

import com.leonbon.esports.model.Game;
import com.leonbon.esports.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Controller
@RequestMapping("/games")
public class GameController {

    @Autowired
    private GameService gameService;

    @Autowired
    private PlayerService playerService;

    @Autowired
    private TeamService teamService;

    @Autowired
    private TournamentService tournamentService;

    @Autowired
    private MatchService matchService;

    @Autowired
    private RankingService rankingService;

    @GetMapping
    public String list(Model model) {
        List<Game> allGames = gameService.findAll();
        Map<String, List<Game>> gamesByCategory = allGames.stream()
                .collect(Collectors.groupingBy(
                        g -> g.getCategoria() != null ? g.getCategoria() : "Otros",
                        LinkedHashMap::new,
                        Collectors.toList()
                ));
        model.addAttribute("gamesByCategory", gamesByCategory);
        return "games/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Game> game = gameService.findById(id);
        if (game.isPresent()) {
            Game g = game.get();
            model.addAttribute("game", g);
            model.addAttribute("players", playerService.findByGameId(id));
            model.addAttribute("teams", teamService.findByGameId(id));
            model.addAttribute("tournaments", tournamentService.findByGameId(id));
            model.addAttribute("matches", matchService.findByGameId(id));
            model.addAttribute("rankings", rankingService.findByGameId(id));
        }
        return "games/detail";
    }
}
