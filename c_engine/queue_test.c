
#include <stdio.h>
#include "queue.h"

int main()
{
    initQueue();

    printf("TICKET COUNTER - QUEUE TEST\n\n");

    enqueueCustomer(1);
    enqueueCustomer(2);
    enqueueCustomer(3);

    printf("Customers added: %d\n", getQueueSize());

    printf("First customer: %d\n", getFrontCustomerId());

    increaseFrontAnger(30);

    printf("First customer anger: %d%%\n",
           getFrontCustomerAnger());

    printf("\nServing customer: %d\n", dequeueCustomer());

    printf("Next customer: %d\n", getFrontCustomerId());

    printf("Remaining customers: %d\n", getQueueSize());

    return 0;
}
