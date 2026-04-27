package com.leonbon.esports.controller;

import com.leonbon.esports.model.Bet;
import com.leonbon.esports.model.Match;
import com.leonbon.esports.model.User;
import com.leonbon.esports.service.BetService;
import com.leonbon.esports.service.MatchService;
import com.leonbon.esports.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Controller
public class UserBetController {

    @Autowired private BetService betService;
    @Autowired private UserService userService;
    @Autowired private MatchService matchService;

    @GetMapping("/my-bets")
    public String myBets(@AuthenticationPrincipal UserDetails userDetails,
                         @RequestParam(required = false) String estado,
                         Model model) {
        User user = userService.findByUsername(userDetails.getUsername());
        if (estado != null && !estado.isEmpty()) {
            model.addAttribute("bets", betService.findByUsuarioIdAndEstado(user.getId(), estado));
            model.addAttribute("selectedEstado", estado);
        } else {
            model.addAttribute("bets", betService.findByUsuarioId(user.getId()));
        }
        model.addAttribute("balance", userService.getBalance(user.getId()));
        return "bets/my-bets";
    }

    @GetMapping("/bets/place/{matchId}")
    public String placeForm(@PathVariable String matchId,
                            @AuthenticationPrincipal UserDetails userDetails,
                            Model model) {
        Optional<Match> opt = matchService.findById(matchId);
        if (opt.isEmpty()) return "redirect:/matches";

        Match match = opt.get();
        User user = userService.findByUsername(userDetails.getUsername());

        model.addAttribute("match", match);
        model.addAttribute("balance", userService.getBalance(user.getId()));
        return "bets/place";
    }

    @PostMapping("/bets/place")
    public String placeBet(@AuthenticationPrincipal UserDetails userDetails,
                           @RequestParam String matchId,
                           @RequestParam String equipoGanador,
                           @RequestParam int monedasApostadas,
                           @RequestParam double cuota,
                           RedirectAttributes ra) {
        User user = userService.findByUsername(userDetails.getUsername());
        Optional<Match> optMatch = matchService.findById(matchId);

        if (optMatch.isEmpty()) {
            ra.addFlashAttribute("error", "Partida no encontrada.");
            return "redirect:/matches";
        }

        Match match = optMatch.get();
        int balance = userService.getBalance(user.getId());

        if (monedasApostadas <= 0) {
            ra.addFlashAttribute("error", "La cantidad debe ser mayor a 0.");
            return "redirect:/bets/place/" + matchId;
        }
        if (monedasApostadas > balance) {
            ra.addFlashAttribute("error", "No tienes suficientes monedas. Balance: " + balance);
            return "redirect:/bets/place/" + matchId;
        }

        if (!userService.deductCoins(user.getId(), monedasApostadas)) {
            ra.addFlashAttribute("error", "Error al descontar monedas.");
            return "redirect:/bets/place/" + matchId;
        }

        Bet bet = new Bet();
        bet.setUsuarioId(user.getId());
        bet.setUsername(user.getUsername());
        bet.setTorneoId(match.getTorneoId());
        bet.setTorneoNombre(match.getTorneoNombre());
        bet.setPartidaId(matchId);
        bet.setDescripcionPartida(
                (match.getEquipoLocal() != null ? match.getEquipoLocal().get("nombre") : "TBD")
                + " vs "
                + (match.getEquipoVisitante() != null ? match.getEquipoVisitante().get("nombre") : "TBD")
        );
        bet.setJuego(match.getJuego());
        bet.setTipoApuesta("ganador_partida");

        Map<String, Object> seleccion = new HashMap<>();
        seleccion.put("equipo_nombre", equipoGanador);
        bet.setSeleccion(seleccion);

        bet.setCuota(cuota);
        bet.setMonedasApostadas(monedasApostadas);
        bet.setGananciaPotencial(monedasApostadas * cuota);
        bet.setEstado("pendiente");
        bet.setFechaApuesta(new Date());

        betService.save(bet);

        ra.addFlashAttribute("success", "Apuesta realizada por " + monedasApostadas + " monedas.");
        return "redirect:/my-bets";
    }
}
