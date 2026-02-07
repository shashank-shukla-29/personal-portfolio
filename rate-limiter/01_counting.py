# ============================================================
# 01 — COUNTING (Loops and "if")
# ============================================================
# Run this:  python 01_counting.py
# ============================================================

# A loop runs the same block of code multiple times.
# "range(5)" means 0, 1, 2, 3, 4 — so we loop 5 times.

print("Counting up (loop):")
for i in range(5):
    print("  step", i)

# We can count how many times we've "allowed" something.
allowed = 0
limit = 3

print("\nSimulating 6 requests with limit 3:")
for request_number in range(1, 7):  # 1, 2, 3, 4, 5, 6
    if allowed < limit:
        allowed = allowed + 1
        print("  Request", request_number, "-> ALLOW (allowed so far:", allowed, ")")
    else:
        print("  Request", request_number, "-> BLOCK (over limit)")

print("\nTotal allowed:", allowed, "| Blocked:", 6 - allowed)
print("\nDone! Next: run   python 02_simple_limiter.py")
