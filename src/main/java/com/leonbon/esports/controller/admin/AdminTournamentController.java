package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Tournament;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.TournamentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/admin/tournaments")
public class AdminTournamentController {

    @Autowired private TournamentService tournamentService;
    @Autowired private GameService gameService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("tournaments", tournamentService.findAll());
        return "admin/tournaments/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Tournament> tournament = tournamentService.findById(id);
        if (tournament.isEmpty()) return "redirect:/admin/tournaments";
        model.addAttribute("tournament", tournament.get());
        return "admin/tournaments/detail";
    }

    @GetMapping("/new")
    public String newTournament(Model model) {
        model.addAttribute("tournament", new Tournament());
        model.addAttribute("games", gameService.findAll());
        return "admin/tournaments/form";
    }

    @GetMapping("/{id}/edit")
    public String edit(@PathVariable String id, Model model) {
        Optional<Tournament> tournament = tournamentService.findById(id);
        if (tournament.isEmpty()) return "redirect:/admin/tournaments";
        model.addAttribute("tournament", tournament.get());
        model.addAttribute("games", gameService.findAll());
        return "admin/tournaments/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Tournament tournament) {
        // Si el id llega como string vacío desde el form, lo ponemos null
        // para que MongoDB genere un ObjectId nuevo
        if (tournament.getId() != null && tournament.getId().isBlank()) {
            tournament.setId(null);
        }
        tournamentService.save(tournament);
        return "redirect:/admin/tournaments";
    }

    @GetMapping("/{id}/delete")
    public String delete(@PathVariable String id) {
        tournamentService.deleteById(id);
        return "redirect:/admin/tournaments";
    }
}
