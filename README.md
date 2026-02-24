1️. Difference between getElementById, getElementsByClassName, querySelector, querySelectorAll ?

answer:: getElementById() returns one element by id.

getElementsByClassName() returns multiple elements by class (live collection).

querySelector() returns first match, querySelectorAll() returns all matches (static NodeList).







2.How to create and insert a new element into the DOM?
--answer:: Use createElement() to create element.

Add content using innerText.

Insert it using appendChild().





3️. What is Event Bubbling?

--answer:: Event starts from child and moves up to parent elements.

It propagates from bottom to top.




4️. What is Event Delegation?

--answer:: Adding event listener to parent to control child elements.

It improves performance and works for dynamic elements.





5️. Difference between preventDefault() and stopPropagation()

--answer:: preventDefault() stops browser’s default behavior.

stopPropagation() stops event from moving to parent elements.
