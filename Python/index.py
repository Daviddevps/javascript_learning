name = "Daniel"
age = 25
print(name)
# if name == "Daniel":
#     print(f"welcome {name}")
if age >= 50:
    print("You are a senior citizens")
elif age >=40:
    print("You are middle aged")
elif age >=30:
    print("You are underAge ")
else:
    print("You are not even close")

# Python loops for loops
for i in range(1,9):
    print(i)

# while loops 
counter = 0
while counter <= 6:
    print(counter)
    counter += 1
# python functions
def Function_Name():
    print("This is a function")
Function_Name()