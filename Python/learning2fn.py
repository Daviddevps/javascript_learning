def checkWhole(numbers):
    if numbers.isdigit():
        return int(numbers)
    else:
        return ""

def checkNum(numbers):
    '''check for numbers between 1-10'''
    if 1 <= numbers and numbers <=10:
        return numbers
