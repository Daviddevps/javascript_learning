def checkNumbers(number):
    return 1 <= number <= 10

num = int(input("Enter a number: "))

if checkNumbers(num):
    print(f"{num} is a valid number")
else:
    print(f"{num} is not a valid number")
