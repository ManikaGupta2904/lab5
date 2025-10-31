Lecture 10 - RegEx Activity
Name: Manika Gupta
Course: CSCI 3172 - Web-Centric Computing 

Description:
creating a series of Regular Expressions



Regular Expression:

^[A-Za-z]+(?: [A-Za-z]+)?$

Maria
maria
maRia
Maria Gabriella
maria Gabriella
Maria gabriella


Last Name
Regular Expression:

^[A-Za-z]+(?:['-][A-Za-z]+)*$

Passed Test Cases:
Smith
smith
smith-burns
Smith-Burns
smith-Burns
O'Brien
o'Brien
O'brien
o'brien



Email
Regular Expression:

^[A-Za-z0-9._-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,5}$


Passed Test Cases:
someone@somewhere.com

Someone-someone@somewhere.com

someone.someone@somewhere.com

Someone-someone@somwewhere.com

someone@somewhere-somewhere.com

Someone-someone@somewhere.somewhere.com

someone.someone@somewhere.co

Someone-someone@somwewhere.info

someone.someone@somewhere-somewhere.co

someone.someone@somewhere-somewhere.info

Someone-someone@somwewhere.somewhere.co
 Failed Test Cases:
Someone-someone@somwewhere.somewhere.inform

regex allows max 5


Password

 Regular Expression:

^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#_\-])[A-Za-z\d@$!%*?&#_\-]{13,}$


 Passed Test Cases:
aB@3bc_e-uxE
aB@3bc_ex-U!
aB@3bc_!5-Ux
2aB#n!3ha-b4

Reflection
Using Regexr.com was really helpful. It showed me right away if my regular expressions were right or wrong. I liked how it highlighted the matches.
It was a bit hard to figure out how to use special characters like dots and dashes. I also had to fix my email pattern a few times.In the end, the tool made it easier to test and learn regex. I understand it much better now.
