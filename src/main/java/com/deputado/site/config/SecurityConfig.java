package com.deputado.site.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable()) // CSRF desativado (sem formulários dinâmicos no momento)
            .authorizeHttpRequests(auth -> auth
                // 🔓 Libera acesso público às páginas e arquivos do site
                .requestMatchers(
                    "/",                 // Página inicial
                    "/professor",        // ✅ Nova página pública
                    "/qr",               // QR Code
                    "/css/**",           // Estilos
                    "/js/**",            // Scripts
                    "/img/**",           // Imagens
                    "/favicon.ico"       // Ícone do site
                ).permitAll()
                // 🔒 Qualquer outra rota exigirá autenticação no futuro
                .anyRequest().authenticated()
            )
            .headers(headers -> headers
                .frameOptions(frame -> frame.sameOrigin())
                .contentTypeOptions(content -> content.disable())
                .cacheControl(cache -> cache.disable())
            );

        return http.build();
    }
}
