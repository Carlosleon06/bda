package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Match;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.MatchService;
import com.leonbon.esports.service.TournamentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/admin/matches")
public class AdminMatchController {

    @Autowired private MatchService matchService;
    @Autowired private GameService gameService;
    @Autowired private TournamentService tournamentService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("matches", matchService.findAll());
        return "admin/matches/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Match> match = matchService.findById(id);
        if (match.isEmpty()) return "redirect:/admin/matches";
        model.addAttribute("match", match.get());
        return "admin/matches/detail";
    }

    @GetMapping("/new")
    public String newMatch(Model model) {
        model.addAttribute("match", new Match());
        model.addAttribute("games", gameService.findAll());
        model.addAttribute("tournaments", tournamentService.findAll());
        return "admin/matches/form";
    }

    @GetMapping("/{id}/edit")
    public String edit(@PathVariable String id, Model model) {
        Optional<Match> match = matchService.findById(id);
        if (match.isEmpty()) return "redirect:/admin/matches";
        model.addAttribute("match", match.get());
        model.addAttribute("games", gameService.findAll());
        model.addAttribute("tournaments", tournamentService.findAll());
        return "admin/matches/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Match match) {
        if (match.getId() != null && match.getId().isBlank()) {
            match.setId(null);
        }
        matchService.save(match);
        return "redirect:/admin/matches";
    }

    @GetMapping("/{id}/delete")
    public String delete(@PathVariable String id) {
        matchService.deleteById(id);
        return "redirect:/admin/matches";
    }
}
