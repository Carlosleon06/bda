package com.leonbon.esports.controller;

import com.leonbon.esports.model.Bet;
import com.leonbon.esports.service.BetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;

import java.util.Optional;

@Controller
@RequestMapping("/bets")
public class BetController {

    @Autowired
    private BetService betService;

    @GetMapping
    public String list() {
        return "redirect:/my-bets";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Bet> bet = betService.findById(id);
        bet.ifPresent(b -> model.addAttribute("bet", b));
        return "bets/detail";
    }
}
