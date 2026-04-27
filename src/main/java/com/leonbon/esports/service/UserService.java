package com.leonbon.esports.service;

import com.leonbon.esports.model.User;
import com.leonbon.esports.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> findAll() {
        return userRepository.findAll();
    }

    public Optional<User> findById(String id) {
        return userRepository.findById(id);
    }

    public User save(User user) {
        return userRepository.save(user);
    }

    public void deleteById(String id) {
        userRepository.deleteById(id);
    }

    public User findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public User findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public User registerUser(String username, String email, String password, String nombre, String pais) {
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setNombre(nombre);
        user.setPais(pais);
        user.setRol("usuario");
        user.setFechaRegistro(new Date());
        user.setActivo(true);

        Map<String, Object> monedas = new HashMap<>();
        monedas.put("balance", 1000);
        monedas.put("moneda", "coins");
        user.setMonedasVirtuales(monedas);

        return userRepository.save(user);
    }

    public void addCoins(String userId, int amount) {
        findById(userId).ifPresent(user -> {
            Map<String, Object> monedas = user.getMonedasVirtuales();
            if (monedas == null) monedas = new HashMap<>();
            int current = monedas.get("balance") != null ? ((Number) monedas.get("balance")).intValue() : 0;
            monedas.put("balance", current + amount);
            user.setMonedasVirtuales(monedas);
            userRepository.save(user);
        });
    }

    public boolean deductCoins(String userId, int amount) {
        Optional<User> opt = findById(userId);
        if (opt.isEmpty()) return false;
        User user = opt.get();
        Map<String, Object> monedas = user.getMonedasVirtuales();
        if (monedas == null) return false;
        int current = monedas.get("balance") != null ? ((Number) monedas.get("balance")).intValue() : 0;
        if (current < amount) return false;
        monedas.put("balance", current - amount);
        user.setMonedasVirtuales(monedas);
        userRepository.save(user);
        return true;
    }

    public int getBalance(String userId) {
        return findById(userId).map(user -> {
            Map<String, Object> monedas = user.getMonedasVirtuales();
            if (monedas == null || monedas.get("balance") == null) return 0;
            return ((Number) monedas.get("balance")).intValue();
        }).orElse(0);
    }

    public void toggleActive(String userId) {
        findById(userId).ifPresent(user -> {
            user.setActivo(!user.isActivo());
            userRepository.save(user);
        });
    }

    public void changeRole(String userId, String newRole) {
        findById(userId).ifPresent(user -> {
            user.setRol(newRole);
            userRepository.save(user);
        });
    }
}
