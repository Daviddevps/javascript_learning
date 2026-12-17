def Validate_choice():
 '''Validate user input'''
 while True:
    choice = input("Enter an option:")
    if choice.isdigit() and int(choice) in range(1,5):
      return int(choice)
    else:
     print("Invalid choice.please enter a number between 1-5")

def validate_search(products):
 '''Validate user input for searchng a product'''
 while True:
    Prod_id = input("Enter an search option:")
    if Prod_id.isdigit() and int(Prod_id) in range(1,len(products) + 1):
      return int(Prod_id)
    else:
     print("Invalid Entry.Please enter a number")


def add_products(products):
  '''Add new product to the Inventory'''
  product = []
  P_Id = len(products) + 1
  product_name = input("Enter product name:")
  product_price = input("Enter product price:")
  product.append(P_Id)
  product.append(product_name)
  product.append(product_price)
  products.append(product)
  print(f"{product_name} has been added successfully")


  choice = input("Do you want to add another product? (y/n):")
  if choice.lower() == "y":
     add_products(products)



def view_products(products):
    '''Display all products in the inventory'''
    if len(products) == 0:
        print("No products available in the inventory")
    else:
        print("\n--- Available Products ---")

        for i in range(len(products)):
            print(f"Product {i + 1}")
            print(f"Name: {products[i][1]}")
            print(f"Price: ₦{products[i][2]}")
            print("---------------------")

def search_product(products):
   '''Search for a product in the Inventory'''
   search_item = validate_search(products)
   for product in products:
      if product[0] == search_item:
         print(f"Product Name:{product[1]}")
         print(f"Product Price:{product[2]}")

         break
      

      