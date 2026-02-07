# ============================================================
# 02 — A SIMPLE RATE LIMITER
# ============================================================
# Run this:  python 02_simple_limiter.py
#
# This is a minimal "fixed window" limiter:
# - We allow up to MAX_REQUESTS per "window" (e.g. per minute).
# - Over the limit -> BLOCK.
# ============================================================

MAX_REQUESTS = 5   # How many requests we allow
WINDOW = 60        # "Window" length in seconds (we don't use real time here; just the idea)

# Store how many requests we've counted so far (in this window).
count = 0

def allow_request():
    """Check if we allow one more request. Returns True = allow, False = block."""
    global count
    if count < MAX_REQUESTS:
        count = count + 1
        return True
    return False

# Simulate 10 people each making 1 request.
print("Limit:", MAX_REQUESTS, "requests per window")
print("Simulating 10 requests:\n")

for i in range(1, 11):
    if allow_request():
        print("  Request", i, "-> ALLOW  (remaining:", MAX_REQUESTS - count, ")")
    else:
        print("  Request", i, "-> BLOCK")

print("\nTotal: 5 allowed, 5 blocked. That's rate limiting!")
print("\n--- You've finished the beginner scripts. ---")
print("Keep learning Python (variables, loops, if, functions), then revisit the full rate limiter.")
