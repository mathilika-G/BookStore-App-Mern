from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
import time

# Setup Chrome
options = Options()
options.add_argument("--start-maximized")
driver = webdriver.Chrome(options=options)

try:
    # Go to login page
    driver.get("http://localhost:5173/login")  # Update route if needed
    time.sleep(2)  # Wait for page to load

    # Fill in login form
    driver.find_element(By.NAME, "username").send_keys("priya")  # Optional if needed
    driver.find_element(By.NAME, "email").send_keys("priya123@example.com")
    driver.find_element(By.NAME, "password").send_keys("Password123!")

    # Click Login
    driver.find_element(By.XPATH, "//button[contains(text(), 'Login')]").click()

    # Wait for SweetAlert
    time.sleep(2)
    alert_title = driver.find_element(By.CLASS_NAME, "swal2-title").text
    print(f"Popup Title: {alert_title}")

    # Click OK on the popup
    driver.find_element(By.CLASS_NAME, "swal2-confirm").click()

    # Wait for navigation
    time.sleep(2)
    current_url = driver.current_url
    print(f"Redirected to: {current_url}")

    if "/home" in current_url:
        print("✅ Login successful and redirected to home page")
    else:
        print("❌ Login failed or redirection did not occur")

except Exception as e:
    print(f"❌ Test failed due to error: {e}")

finally:
    time.sleep(2)
    driver.quit()
