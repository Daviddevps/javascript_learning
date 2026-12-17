def check_if_numbers(guess):
     if guess.isdigit():
      return int(guess)
     else:
      return ""

def checkNumbers(guess):
     '''checking if numbers in range 1-10
     '''
     if guess >= 1 and guess <= 10:
        return guess

