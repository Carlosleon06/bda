package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Team;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.TeamService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Controller
@RequestMapping("/admin/teams")
public class AdminTeamController {

    @Autowired private TeamService teamService;
    @Autowired private GameService gameService;

    @GetMapping
    public String list(Model model) {
        model.addAttribute("teams", teamService.findAll());
        return "admin/teams/list";
    }

    @GetMapping("/new")
    public String newTeam(Model model) {
        model.addAttribute("team", new Team());
        model.addAttribute("games", gameService.findAll());
        return "admin/teams/form";
    }

    @GetMapping("/{id}/edit")
    public String edit(@PathVariable String id, Model model) {
        Optional<Team> team = teamService.findById(id);
        if (team.isEmpty()) return "redirect:/admin/teams";
        model.addAttribute("team", team.get());
        model.addAttribute("games", gameService.findAll());
        return "admin/teams/form";
    }

    @PostMapping("/save")
    public String save(@ModelAttribute Team team) {
        if (team.getId() != null && team.getId().isBlank()) {
            team.setId(null);
        }
        teamService.save(team);
        return "redirect:/admin/teams";
    }

    @GetMapping("/{id}/delete")
    public String delete(@PathVariable String id) {
        teamService.deleteById(id);
        return "redirect:/admin/teams";
    }
}
