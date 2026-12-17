import my_functions
print("""Select an option
1. Add new product
2. View all product
3. Search product
4.Delete product""")
option = my_functions.check_if_numbers(input("Enter your option:"))

# def add_product():
#     name = input("Enter product name: ")
#     quantity = int(input("Enter quantity: "))
#     inventory[name] = quantity
#     print(inventory)
#     print(name, "added!")
# if option == 1:
#     add_product()