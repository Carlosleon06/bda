package com.leonbon.esports.controller.admin;

import com.leonbon.esports.model.Bet;
import com.leonbon.esports.service.BetService;
import com.leonbon.esports.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.Date;
import java.util.Optional;

@Controller
@RequestMapping("/admin/bets")
public class AdminBetController {

    @Autowired private BetService betService;
    @Autowired private UserService userService;

    @GetMapping
    public String list(@RequestParam(required = false) String estado, Model model) {
        if (estado != null && !estado.isEmpty()) {
            model.addAttribute("bets", betService.findByEstado(estado));
            model.addAttribute("selectedEstado", estado);
        } else {
            model.addAttribute("bets", betService.findAll());
        }
        return "admin/bets/list";
    }

    @GetMapping("/{id}")
    public String detail(@PathVariable String id, Model model) {
        Optional<Bet> bet = betService.findById(id);
        bet.ifPresent(b -> model.addAttribute("bet", b));
        return "admin/bets/detail";
    }

    @PostMapping("/{id}/approve")
    public String approve(@PathVariable String id, RedirectAttributes ra) {
        Optional<Bet> opt = betService.findById(id);
        if (opt.isPresent()) {
            Bet bet = opt.get();
            bet.setEstado("activa");
            betService.save(bet);
            ra.addFlashAttribute("success", "Apuesta aprobada.");
        }
        return "redirect:/admin/bets";
    }

    @PostMapping("/{id}/settle")
    public String settle(@PathVariable String id, @RequestParam String resultado, RedirectAttributes ra) {
        Optional<Bet> opt = betService.findById(id);
        if (opt.isPresent()) {
            Bet bet = opt.get();
            bet.setFechaResolucion(new Date());
            if ("ganada".equals(resultado)) {
                bet.setEstado("ganada");
                double ganancia = bet.getMonedasApostadas() * bet.getCuota();
                bet.setMonedasGanadas(ganancia);
                userService.addCoins(bet.getUsuarioId(), (int) ganancia);
                ra.addFlashAttribute("success", "Apuesta liquidada como GANADA. +" + (int) ganancia + " monedas al usuario.");
            } else {
                bet.setEstado("perdida");
                bet.setMonedasGanadas(0);
                ra.addFlashAttribute("success", "Apuesta liquidada como PERDIDA.");
            }
            betService.save(bet);
        }
        return "redirect:/admin/bets";
    }

    @PostMapping("/{id}/cancel")
    public String cancel(@PathVariable String id, RedirectAttributes ra) {
        Optional<Bet> opt = betService.findById(id);
        if (opt.isPresent()) {
            Bet bet = opt.get();
            bet.setEstado("cancelada");
            bet.setFechaResolucion(new Date());
            betService.save(bet);
            userService.addCoins(bet.getUsuarioId(), bet.getMonedasApostadas());
            ra.addFlashAttribute("success", "Apuesta cancelada. Monedas devueltas al usuario.");
        }
        return "redirect:/admin/bets";
    }
}
