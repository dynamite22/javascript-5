## what i learnt
## objects literals 
To understand object in javascript, compare it to real life objects cause they have properties and things they can do
E.g a phone is a real object
properties = colour, size, models
things it can do = ring, take a picture, playmusic

An object in javascript is no different
E.g user object
properties = email, username, gender
methods(i.e things it can do) = log in, log out

blog object
properties = title, content, author
methods(i.e things it can do) = publish, unpublish, delete

we have built in object such as : a date object, a Math object and so on

## object literal notations
we use {} to create an object using object literal notations.

[] - square braces to make an array

## how to access or update objects
dot(.) notation E.g user.name
square bracket([]) notation E.g user['name'] = newname, console.log(user['name'])

methods are still functions but it is defined in an object 

to define multiple bl;g we use 'THIS' keyword

'This' keyword - a context object and it represent the context in which the current code is executed, so depending on where and how we use it, its value is going to be different.
arrow(=>) function work differently with 'this' keyword

in other to use 'this' inside a method to refer to the actual object that the method is on, we need to use a regular function.

just like we can store strings, numbers, booleans inside an array, we can also store object inside an array.

##Math object
a built in object
E.g round - to round up a number to the closest round figure
floor - to round up a number down
ceil - to round up a number up
trunc - to remove decimal in numbers 
random  - to generate  a random number from 0-1

primitive types = numbers, strings, booleans, null, undefined, symbols
reference type = all types of object, object literals, arrays, functions, dates, all other objects

**difference between primitive type and reference type has all to do with how they are stored and used in memory.**

when we create a primitive value in a variable, that value is stored on the stack and can be accessed quickly when we need it, but the space inside the stack is limited

for reference type it is stored on the heap, it has more space but is slower

when we make a copy of the primitive value , we make a new copy on the stack, but 
for reference we only make a copy of the pointer on the stack which point to the same data.
