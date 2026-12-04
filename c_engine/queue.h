
#ifndef QUEUE_H
#define QUEUE_H

#define MAX_CUSTOMERS 10

typedef struct {
    int id;
    int anger;
} Customer;

void initQueue();
int enqueueCustomer(int id);
int dequeueCustomer();
int getFrontCustomerId();
int getFrontCustomerAnger();
int increaseFrontAnger(int amount);
int getQueueSize();

#endif
