import speech_recognition as sr
import threading
import time
import sys

recognizer = sr.Recognizer()
listening = True

def animate():
    dots = ["Listening.", "Listening..", "Listening..."]
    i = 0
    while listening:
        sys.stdout.write("\r" + dots[i % 3])
        sys.stdout.flush()
        i += 1
        time.sleep(0.5)

# Start animation in background
t = threading.Thread(target=animate)
t.start()

with sr.Microphone() as source:
    audio = recognizer.listen(source)

listening = False
t.join()

print("\nProcessing speech...")

try:
    text = recognizer.recognize_google(audio)
    print("You said:", text)
except:
    print("Could not understand")
