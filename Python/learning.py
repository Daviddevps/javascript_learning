import random
import learning2fn
while True:
    numbers = random.randint(1,10)
    user_guess = learning2fn.checkWhole(input("Enter the Number:"))
    if user_guess == "":
     print("Plese enter only digits btw 1-10")
     continue

    if  learning2fn.checkNum(user_guess) is None:
     print("Please enter a number between 1-10")
     continue

    if user_guess == numbers:
        print("You guessed right")
        break
    else:
        print(f"You guessed wrong the numbers is {numbers}")

