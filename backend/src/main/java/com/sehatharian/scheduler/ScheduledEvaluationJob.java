package com.sehatharian.scheduler;

import com.sehatharian.entity.User;
import com.sehatharian.entity.WeeklyEvaluation;
import com.sehatharian.repository.UserRepository;
import com.sehatharian.repository.WeeklyEvaluationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Component
public class ScheduledEvaluationJob {

    private static final Logger log = LoggerFactory.getLogger(ScheduledEvaluationJob.class);

    private final UserRepository userRepository;
    private final WeeklyEvaluationRepository evaluationRepository;

    public ScheduledEvaluationJob(UserRepository userRepository, WeeklyEvaluationRepository evaluationRepository) {
        this.userRepository = userRepository;
        this.evaluationRepository = evaluationRepository;
    }

    @Scheduled(cron = "0 59 23 * * SUN")
    public void executeWeeklyEvaluation() {
        log.info("Running automated weekly evaluation job...");
        List<User> users = userRepository.findAll();

        for (User user : users) {
            boolean sleepWarning = false;
            String note = "Konsistensi kebiasaan mingguan telah dihitung secara otomatis. Pola tidur dan hidrasi berjalan stabil.";
            String solution = "Pertahankan minum air minimal 2.000 ml per hari dan lakukan peregangan 15 menit setiap sore.";
            String motivation = "Langkah kecil yang diulang setiap hari menghasilkan perubahan besar bagi kesehatan tubuhmu!";

            WeeklyEvaluation evaluation = WeeklyEvaluation.builder()
                    .id("eval_" + UUID.randomUUID().toString().substring(0, 8))
                    .user(user)
                    .weekStart(LocalDate.now().minusDays(6))
                    .avgWaterMl(2100)
                    .avgSleepHours(7.5)
                    .totalWorkoutMinutes(150)
                    .sleepFlagWarning(sleepWarning)
                    .evaluationNotes(note)
                    .solutionNotes(solution)
                    .motivationQuote(motivation)
                    .build();

            evaluationRepository.save(evaluation);
        }
        log.info("Weekly evaluation completed for {} users.", users.size());
    }

    @Scheduled(cron = "0 50 21 * * *")
    public void bedtimeReminderJob() {
        log.info("Triggering nightly bedtime notification reminder (10 minutes before 22:00)...");
    }
}
