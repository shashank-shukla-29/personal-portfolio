# ============================================================
# 00 — HELLO (Your first program)
# ============================================================
# Run this:  python 00_hello.py
# ============================================================

# This prints a message to the screen.
print("Hello! You just ran your first Python program.")

# A "variable" is a name for a value. We store the number 5 in "count".
count = 5
print("Count is:", count)

# We can change it.
count = count + 1
print("Now count is:", count)

# We can use words (strings) too.
name = "you"
print("Nice to meet you,", name)

# Simple math: 10 requests, limit 3 — we'll use this idea later.
requests = 10
limit = 3
print("Requests:", requests, "Limit:", limit)
print("Would block", requests - limit, "if we only allow", limit)

print("\nDone! Next: run   python 01_counting.py")
