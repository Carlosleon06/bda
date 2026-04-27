package com.leonbon.esports.controller;

import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.RankingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/rankings")
public class RankingController {

    @Autowired
    private RankingService rankingService;

    @Autowired
    private GameService gameService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("rankings", rankingService.findAll());
        model.addAttribute("games", gameService.findAll());
        return "rankings/list";
    }
}
