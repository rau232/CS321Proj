# Expense Tracker - Python Version

expenses = []

def add_expense():
    amount = float(input("Enter amount: "))
    category = input("Enter category (Food/Transport/Utilities/etc): ")
    date = input("Enter date (YYYY-MM-DD): ")

    expense = {
        "amount": amount,
        "category": category,
        "date": date
    }

    expenses.append(expense)
    print("Expense added successfully!\n")


def show_summary():
    if len(expenses) == 0:
        print("No expenses recorded.\n")
        return

    total = 0
    category_totals = {}

    for expense in expenses:
        total += expense["amount"]

        category = expense["category"]

        if category in category_totals:
            category_totals[category] += expense["amount"]
        else:
            category_totals[category] = expense["amount"]

    print("\n===== Expense Summary =====")
    print("Total Spending:", total)

    print("\nBy Category:")
    for cat, amt in category_totals.items():
        print(cat, ":", amt)

    highest = max(category_totals, key=category_totals.get)

    print("\nSpending Insight:")
    print("Highest spending category:", highest)
    print("==========================\n")


while True:

    print("1. Add Expense")
    print("2. View Summary")
    print("3. Exit")

    choice = input("Choose: ")

    if choice == "1":
        add_expense()

    elif choice == "2":
        show_summary()

    elif choice == "3":
        print("Program Ended")
        break

    else:
        print("Invalid choice\n")