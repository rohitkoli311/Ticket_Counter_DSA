
#ifndef QUESTIONS_H
#define QUESTIONS_H

typedef struct {
    const char *question;
    const char *options[4];
    int correctAnswer;
} Question;

extern Question questionBank[];
extern int totalQuestions;

#endif
