
#include "queue.h"

Customer customers[MAX_CUSTOMERS];

int front = 0;
int rear = -1;
int count = 0;

void initQueue()
{
    front = 0;
    rear = -1;
    count = 0;
}

int enqueueCustomer(int id)
{
    if (count == MAX_CUSTOMERS)
        return 0;

    rear = (rear + 1) % MAX_CUSTOMERS;

    customers[rear].id = id;
    customers[rear].anger = 0;

    count++;

    return 1;
}

int dequeueCustomer()
{
    if (count == 0)
        return -1;

    int id = customers[front].id;

    front = (front + 1) % MAX_CUSTOMERS;
    count--;

    return id;
}

int getFrontCustomerId()
{
    if (count == 0)
        return -1;

    return customers[front].id;
}

int getFrontCustomerAnger()
{
    if (count == 0)
        return -1;

    return customers[front].anger;
}

int increaseFrontAnger(int amount)
{
    if (count == 0)
        return -1;

    customers[front].anger += amount;

    if (customers[front].anger > 100)
        customers[front].anger = 100;

    return customers[front].anger;
}

int getQueueSize()
{
    return count;
}
