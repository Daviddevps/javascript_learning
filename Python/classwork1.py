#system generate a random number btw 1 to 10
# user has to guess the number
# if guess is correct, print "You guesssed right!
# if guess is wrong print You guessed wrong , the number was <number> redude
#  the user score by 1 and ask user to to guess again until the score is 0 or ".
import random
import my_functions
score = 0
while True:
    number = random.randint(1,10)
    user_guess = my_functions.check_if_numbers(input("Enter your guess(1-10):"))
    if user_guess == "":
     print("Please enter only digits between 1-10")
     continue
    # if not user_guess:
    #   print("Please enter only digits between 1-10")
    #   continue
    # check if users guess is in range 
    if my_functions.checkNumbers(user_guess) is None:
     print("Please enter a number btw 1-10")
     continue
    # print(user_guess)
    if user_guess == number:
     print("You guessed right")      
     continue
    else:
     print(f"You guessed wrong! the number was {number}")
    score -= 1
    print(f"Please try again ")

