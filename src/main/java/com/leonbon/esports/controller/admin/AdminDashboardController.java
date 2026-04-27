package com.leonbon.esports.controller.admin;

import com.leonbon.esports.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/admin")
public class AdminDashboardController {

    @Autowired private GameService gameService;
    @Autowired private PlayerService playerService;
    @Autowired private TeamService teamService;
    @Autowired private TournamentService tournamentService;
    @Autowired private MatchService matchService;
    @Autowired private BetService betService;
    @Autowired private UserService userService;
    @Autowired private RankingService rankingService;

    @GetMapping
    public String dashboard(Model model) {
        model.addAttribute("totalGames", gameService.findAll().size());
        model.addAttribute("totalPlayers", playerService.findAll().size());
        model.addAttribute("totalTeams", teamService.findAll().size());
        model.addAttribute("totalTournaments", tournamentService.findAll().size());
        model.addAttribute("totalMatches", matchService.findAll().size());
        model.addAttribute("totalBets", betService.findAll().size());
        model.addAttribute("totalUsers", userService.findAll().size());
        model.addAttribute("totalRankings", rankingService.findAll().size());
        model.addAttribute("pendingBets", betService.findByEstado("pendiente"));
        model.addAttribute("recentUsers", userService.findAll());
        return "admin/dashboard";
    }
}
