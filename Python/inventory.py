'''Inventory management system'''
from InventoryMy import  Validate_choice ,add_products,view_products,search_product

products = []

# show menu options
while True:
 print('''
Select an option
1.Add new Products
2.view all products
3. Search products
4. delete products
5.Exit
''')
 choice = Validate_choice()

 if choice == 1:
     add_products(products)
 elif choice == 2:
     view_products(products)
 elif choice == 3:
    search_product(products)
 elif choice == 4:
    delete_producta()
 elif choice == 5:
    print("Exiting program .......")
    break

