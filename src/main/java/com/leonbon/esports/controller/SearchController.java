package com.leonbon.esports.controller;

import com.leonbon.esports.model.Game;
import com.leonbon.esports.model.Player;
import com.leonbon.esports.model.Team;
import com.leonbon.esports.model.Tournament;
import com.leonbon.esports.service.GameService;
import com.leonbon.esports.service.PlayerService;
import com.leonbon.esports.service.TeamService;
import com.leonbon.esports.service.TournamentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Controller
public class SearchController {

    private static final int API_LIMIT = 5;
    private static final int PAGE_LIMIT = 50;

    @Autowired
    private GameService gameService;
    @Autowired
    private PlayerService playerService;
    @Autowired
    private TeamService teamService;
    @Autowired
    private TournamentService tournamentService;

    @GetMapping("/search")
    public String searchPage(@RequestParam(value = "q", required = false) String q, Model model) {
        String query = q == null ? "" : q.trim();
        model.addAttribute("query", query);
        if (query.isEmpty()) {
            model.addAttribute("games", List.of());
            model.addAttribute("players", List.of());
            model.addAttribute("teams", List.of());
            model.addAttribute("tournaments", List.of());
            return "search/results";
        }
        model.addAttribute("games", limit(gameService.searchByNombre(query), PAGE_LIMIT));
        model.addAttribute("players", limit(playerService.searchByGamertag(query), PAGE_LIMIT));
        model.addAttribute("teams", limit(teamService.searchByNombre(query), PAGE_LIMIT));
        model.addAttribute("tournaments", limit(tournamentService.searchByNombre(query), PAGE_LIMIT));
        return "search/results";
    }

    @GetMapping(value = "/api/search", produces = MediaType.APPLICATION_JSON_VALUE)
    @ResponseBody
    public Map<String, List<Map<String, String>>> apiSearch(@RequestParam(value = "q", required = false) String q) {
        String query = q == null ? "" : q.trim();
        Map<String, List<Map<String, String>>> out = new LinkedHashMap<>();
        out.put("games", new ArrayList<>());
        out.put("players", new ArrayList<>());
        out.put("teams", new ArrayList<>());
        out.put("tournaments", new ArrayList<>());
        if (query.isEmpty()) {
            return out;
        }
        for (Game g : limit(gameService.searchByNombre(query), API_LIMIT)) {
            out.get("games").add(hit(g.getId(), g.getNombre(), g.getCategoria(), "/games/" + g.getId()));
        }
        for (Player p : limit(playerService.searchByGamertag(query), API_LIMIT)) {
            out.get("players").add(hit(p.getId(), p.getGamertag(), p.getRol(), "/players/" + p.getId()));
        }
        for (Team t : limit(teamService.searchByNombre(query), API_LIMIT)) {
            out.get("teams").add(hit(t.getId(), t.getNombre(), t.getTag(), "/teams/" + t.getId()));
        }
        for (Tournament t : limit(tournamentService.searchByNombre(query), API_LIMIT)) {
            out.get("tournaments").add(hit(t.getId(), t.getNombre(), t.getJuego(), "/tournaments/" + t.getId()));
        }
        return out;
    }

    private static Map<String, String> hit(String id, String label, String sub, String path) {
        Map<String, String> m = new HashMap<>();
        m.put("id", id);
        m.put("label", label != null ? label : "");
        m.put("sub", sub != null ? sub : "");
        m.put("path", path);
        return m;
    }

    private static <T> List<T> limit(List<T> list, int max) {
        if (list == null || list.isEmpty()) {
            return List.of();
        }
        if (list.size() <= max) {
            return list;
        }
        return list.subList(0, max);
    }
}
