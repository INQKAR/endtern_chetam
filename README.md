# Recipes Sharing Website - Final Project

## Project Description
**Recipes Sharing Website** is an interactive, fully responsive web application built for culinary enthusiasts to discover, manage, and share homemade recipes. The project features an elegant and aesthetic dark-themed user interface accented with golden details. 

This platform serves as a modern Single Page Database Architecture preview (powered by local storage), allowing users to maintain an active registry of their favorite dishes, calculate nutrition/calories, and seamlessly manage restaurant-style or home-cooked menus.

---

## Implemented Features

### 1. Full CRUD Architecture (25% Weight)
* **Create:** Users can seamlessly add new culinary formulas with specialized input tracking (Name, Category, Calories, and Ingredients) using an integrated interactive form.
* **Read:** Recipes are fetched dynamically and rendered inside both a modular interactive visual gallery grid on the landing page and a structural tabular view in the control panel.
* **Update:** Implemented an inline stateful update cycle. Clicking the "Edit" button populates the control form with existing variables via a hidden metadata index field, transforming the submission button into a responsive modification pipeline.
* **Delete:** Users can eliminate specific entries from the local instance. Built-in interactive confirmation prompts guard against accidental deletions.

### 2. Smart Lexical Sorting & Live Filtering (10% Weight)
* **Real-time Search:** A dynamic text lookup scanner loops through recipe titles and ingredient lists concurrently, utilizing string optimization (`toLowerCase()`) to display immediate matches.
* **Category Toggles:** Quick-action filter buttons isolate target data classifications (*Meat, Pasta, Salad, Dessert*) across live pages instantly.
* **Alphabetical Sorting:** Toggleable dual-state sorting re-orders data flows sequentially from A-to-Z or Z-to-A on demand, adapting active table UI symbols (`▲ / ▼`) seamlessly.

### 3. JavaScript & Advanced jQuery Engineering (15% Weight)
* **Data Persistence:** Utilizes native browser client memory layers (`localStorage`) to serialize, store, and unpack the global JSON data schema safely across operational shifts and window updates.
* **Smooth UI Transitions:** Integrates responsive jQuery animation handlers. Includes smooth scrolling behavior mechanics using `.animate()` when triggering structural edit functions and clean layout fade cycles (`.fadeOut()`) to handle row removal transitions cleanly.
* **Form & Identity Validation:** Embedded access modal views manage structural login sequences, validating string attributes safely with visual warning alerts.

---

## Instructions on How to Use

1. **Exploring Content (`index.html` & `menu.html`):**
   * Open the homepage to look over the gallery block cards.
   * Click the filter buttons (e.g., *Meat, Pasta*) to instantly hide irrelevant items. 
   * Navigate to the Menu page to check general static nutrition statistics.

2. **Managing the Database (`add-recipe.html`):**
   * **To Add a Recipe:** Complete the fields inside the "Add New Recipe" card panel and press **Save Recipe**. The entry will immediately generate a new row inside the tracking table below.
   * **To Edit a Recipe:** Click the **Edit** button in any row. The application smoothly scrolls up to the form, loads the values, and turns the form into update mode. Change any field and click **Save**.
   * **To Remove a Recipe:** Click the red **Delete** button. Confirm the popup action window, and the table row will smoothly fade away.

3. **Searching and Organizing:**
   * Type any letter or ingredient keyword into the live search input box to instantly screen rows.
   * Click **Sort A-Z** to re-arrange names alphabetically.