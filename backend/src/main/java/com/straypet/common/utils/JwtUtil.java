package com.straypet.common.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import java.util.Date;
import java.util.Map;

/**
 * JWT 令牌工具类
 */
public class JwtUtil {

    /**
     * 生成 JWT
     *
     * @param secretKey 密钥
     * @param ttlMillis 有效期（毫秒）
     * @param claims    载荷
     */
    public static String createJWT(String secretKey, long ttlMillis, Map<String, Object> claims) {
        long exp = System.currentTimeMillis() + ttlMillis;
        return Jwts.builder()
                .setClaims(claims)
                .signWith(SignatureAlgorithm.HS256, secretKey)
                .setExpiration(new Date(exp))
                .compact();
    }
    /**
     * 解析 JWT 载荷
     */
    public static Claims parseJWT(String secretKey, String token) {
        return Jwts.parser()
                .setSigningKey(secretKey)
                .parseClaimsJws(token)
                .getBody();
    }
}
