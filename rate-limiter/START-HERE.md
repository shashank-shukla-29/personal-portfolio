# You've Never Coded — Start Here

This folder is for **complete beginners**. No experience needed.

---

## Step 1: Install Python

1. Go to **https://www.python.org/downloads/**
2. Download Python **3.11** or **3.12** for Windows.
3. Run the installer.
4. **Important:** Check the box **"Add Python to PATH"** before clicking Install.
5. Finish the install.

**Check it worked:**  
Open **Command Prompt** or **PowerShell**, type:

```
python --version
```

You should see something like `Python 3.11.x`. If you get "not recognized," Python isn’t in your PATH — rerun the installer and enable "Add to PATH."

---

## Step 2: Run your first program

1. Open **Command Prompt** or **PowerShell**.
2. Go to this folder:
   ```
   cd Desktop\Projects\weather-app\rate-limiter
   ```
   (Adjust if your project lives somewhere else.)
3. Run:
   ```
   python 00_hello.py
   ```

You should see a few lines printed. **You just ran code.** That’s your starting point.

---

## Step 3: Do the lessons in order

Run each file **in order**. Read the comments inside the files — they explain what each line does.

| File | What you’ll see |
|------|------------------|
| **00_hello.py** | Printing text, variables, simple math |
| **01_counting.py** | Loops and “if” — counting things |
| **02_simple_limiter.py** | A tiny rate limiter: allow vs block |

Don’t rush. Run one, read the code, change a number or a word, run again. That’s how you learn.

---

## Step 4: What to learn next (after these 3 files)

Once you’re comfortable running and editing these:

1. **Python basics**  
   - [Python.org tutorial](https://docs.python.org/3/tutorial/) (free, official)  
   - Or: "Python for Everybody" on Coursera (free)

2. **Practice**  
   - Small exercises: [Practice Python](https://www.practicepython.org/)

3. **Then**  
   - Functions, then lists/dicts, then simple classes.  
   - After that, the full rate limiter (algorithms, threading, etc.) will make much more sense.

---

## Quick reference: run a file

```
cd Desktop\Projects\weather-app\rate-limiter
python 00_hello.py
python 01_counting.py
python 02_simple_limiter.py
```

---

You don’t need to understand everything at once. Run the scripts, play with them, and come back to this when you’re ready for the next step.
