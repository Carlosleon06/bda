package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Ranking;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.RankingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/admin/rankings")
public class AdminRankingController {

    @Autowired private RankingService rankingService;
    @Autowired private GameService gameService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("rankings", rankingService.findAll());
        model.addAttribute("games", gameService.findAll());
        return "admin/rankings/list";
    }

    @GetMapping("/new")
    public String newRanking(Model model) {
        model.addAttribute("ranking", new Ranking());
        model.addAttribute("games", gameService.findAll());
        return "admin/rankings/form";
    }

    @GetMapping("/{id}/edit")
    public String edit(@PathVariable String id, Model model) {
        Optional<Ranking> ranking = rankingService.findById(id);
        ranking.ifPresent(r -> model.addAttribute("ranking", r));
        model.addAttribute("games", gameService.findAll());
        return "admin/rankings/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Ranking ranking) {
        rankingService.save(ranking);
        return "redirect:/admin/rankings";
    }

    @GetMapping("/{id}/delete")
    public String delete(@PathVariable String id) {
        rankingService.deleteById(id);
        return "redirect:/admin/rankings";
    }
}
