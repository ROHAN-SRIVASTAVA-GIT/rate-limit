package com.example.backend.config;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
@Component
public class RateLimitConfig {
    private final ConcurrentHashMap<String , Bucket> catche = new  ConcurrentHashMap<>();

    public Bucket resloveBucket(String ip){
     return catche.computeIfAbsent(ip , k -> newBucket());
    }

    private Bucket newBucket(){
      Bandwidth limit = Bandwidth.builder()
              .capacity(3)
              .refillIntervally(3 , Duration.ofMinutes(1))
              .build();
      return  Bucket.builder()
              .addLimit(limit)
              .build();

    }



}

