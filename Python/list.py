# python list
"""Python list is an ordered,mutable set of elements"""
fruits = list()
fruits.append("orange")
fruits.append("pineapple")
fruits.append("apple")
fruits.append("guava")
fruits.append("Kiwi")
print(fruits)

# Remove items from a list 
""" removed_item = fruits.pop()
print(f"item removed was:{removed_item.capitalize()}")
 """
# List slicing 
# print(fruits[2:])
 # loweRange and upperange 
print(fruits[:]) # All the list
print(fruits[1:4])
print(fruits[:-3]) # start counting from the back

gender = "Male"

print(gender.count("e"))
# split method 
sentence = "Python is an interesting programming language"
sentence_list = sentence.split(" ")
print(sentence_list)
print(f'Numbers of items in this list is {len(sentence_list)}')

# join Method
new_Sentence =  " ".join(sentence_list)
print(new_Sentence)


classwork = "The journey of prgramming is almost as interesting as it is difficult" \
"but the fruits therof is worth every effort"

def count_words(text):
    return len(text.split(" "))

print(count_words(classwork))

def count_words(strings):
    words = strings.split(" ")
    number_of_words = len(words)
    return number_of_words

word_count = count_words(classwork)
print(word_count)


# Extending a list 
country = ["Nigeria", "Ghana", "Senegal", "Cameroun"]
europe = ["France", "Russaia", "United Kingdom" , "NetherLand"]
country.extend(europe)
print(country)


original_list = country.copy()

# Sort method
# print(country)
print(country.sort())