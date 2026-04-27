package com.leonbon.esports.service;

import com.leonbon.esports.model.Bet;
import com.leonbon.esports.repository.BetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.Optional;

@Service
public class BetService {

    @Autowired
    private BetRepository betRepository;

    @Autowired
    private UserService userService;

    public List<Bet> findAll() {
        return betRepository.findAll();
    }

    public Optional<Bet> findById(String id) {
        return betRepository.findById(id);
    }

    public Bet save(Bet bet) {
        return betRepository.save(bet);
    }

    public void deleteById(String id) {
        betRepository.deleteById(id);
    }

    public List<Bet> findByUsuarioId(String usuarioId) {
        return betRepository.findByUsuarioId(usuarioId);
    }

    public List<Bet> findByPartidaId(String partidaId) {
        return betRepository.findByPartidaId(partidaId);
    }

    public List<Bet> findByEstado(String estado) {
        return betRepository.findByEstado(estado);
    }

    public List<Bet> findByUsuarioIdAndEstado(String usuarioId, String estado) {
        return betRepository.findByUsuarioIdAndEstado(usuarioId, estado);
    }

    public void settleBet(String betId, boolean won) {
        findById(betId).ifPresent(bet -> {
            bet.setFechaResolucion(new Date());
            if (won) {
                bet.setEstado("ganada");
                double ganancia = bet.getMonedasApostadas() * bet.getCuota();
                bet.setMonedasGanadas(ganancia);
                userService.addCoins(bet.getUsuarioId(), (int) ganancia);
            } else {
                bet.setEstado("perdida");
                bet.setMonedasGanadas(0);
            }
            betRepository.save(bet);
        });
    }

    public void cancelBet(String betId) {
        findById(betId).ifPresent(bet -> {
            bet.setEstado("cancelada");
            bet.setFechaResolucion(new Date());
            betRepository.save(bet);
            userService.addCoins(bet.getUsuarioId(), bet.getMonedasApostadas());
        });
    }

    public void approveBet(String betId) {
        findById(betId).ifPresent(bet -> {
            bet.setEstado("activa");
            betRepository.save(bet);
        });
    }
}
