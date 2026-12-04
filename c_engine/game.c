
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <emscripten.h>
#include "queue.h"
#include "questions.h"

// Shuffled question order
int questionOrder[200];
int shuffledCount = 0;

// Shuffle the question indices (Fisher-Yates)
void shuffleQuestions()
{
    srand(time(NULL));
    shuffledCount = totalQuestions;

    for (int i = 0; i < totalQuestions; i++)
        questionOrder[i] = i;

    for (int i = totalQuestions - 1; i > 0; i--)
    {
        int j = rand() % (i + 1);
        int temp = questionOrder[i];
        questionOrder[i] = questionOrder[j];
        questionOrder[j] = temp;
    }
}

// Initialize game
EMSCRIPTEN_KEEPALIVE
void gameInit()
{
    initQueue();

    enqueueCustomer(1);
    enqueueCustomer(2);
    enqueueCustomer(3);
    enqueueCustomer(4);
    enqueueCustomer(5);

    shuffleQuestions();
}

// Queue functions
EMSCRIPTEN_KEEPALIVE
int getCustomers()
{
    return getQueueSize();
}

EMSCRIPTEN_KEEPALIVE
int getCurrentCustomer()
{
    return getFrontCustomerId();
}

EMSCRIPTEN_KEEPALIVE
int serveCustomer()
{
    return dequeueCustomer();
}

EMSCRIPTEN_KEEPALIVE
int increaseAnger(int amount)
{
    return increaseFrontAnger(amount);
}

EMSCRIPTEN_KEEPALIVE
int getAnger()
{
    return getFrontCustomerAnger();
}

// Question bank functions (use shuffled order)
EMSCRIPTEN_KEEPALIVE
int getTotalQuestions()
{
    return totalQuestions;
}

EMSCRIPTEN_KEEPALIVE
const char* getQuestion(int index)
{
    if (index < 0 || index >= totalQuestions)
        return "";

    int real = questionOrder[index % shuffledCount];
    return questionBank[real].question;
}

EMSCRIPTEN_KEEPALIVE
const char* getOption(int index, int option)
{
    if (index < 0 || index >= totalQuestions)
        return "";

    if (option < 0 || option >= 4)
        return "";

    int real = questionOrder[index % shuffledCount];
    return questionBank[real].options[option];
}

EMSCRIPTEN_KEEPALIVE
int getCorrectAnswer(int index)
{
    if (index < 0 || index >= totalQuestions)
        return -1;

    int real = questionOrder[index % shuffledCount];
    return questionBank[real].correctAnswer;
}

// Re-shuffle (called on restart)
EMSCRIPTEN_KEEPALIVE
void reshuffleQuestions()
{
    shuffleQuestions();
}
