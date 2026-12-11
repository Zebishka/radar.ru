carNumber = "01 A 123 BC"
speed = 75
limit = 60

if speed <= limit:
    print("Машина", carNumber, "едет нормально")

elif speed <= limit + 20:
    print("Штраф 100 сомони")

elif speed <= limit + 40:
    print("Штраф 300 сомони")

else:
    print("Штраф 500 сомони и лишение прав")