
#include <stdio.h>
#include <emscripten.h>

EMSCRIPTEN_KEEPALIVE
int addNumbers(int a, int b)
{
    return a + b;
}

int main()
{
    printf("Welcome to Ticket Counter DSA Game!\n");
    printf("C Engine Connected Successfully!\n");

    return 0;
}
