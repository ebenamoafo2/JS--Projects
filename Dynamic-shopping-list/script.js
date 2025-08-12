 // Get references to elements
      const list = document.querySelector("ul");
      const input = document.getElementById("item");
      const addButton = document.querySelector("div button");

      // Function that runs when button is clicked
      function addItem() {
        // Store input value
        const itemText = input.value;

        // If empty, do nothing
        if (itemText.trim() === "") return;

        // Clear input
        input.value = "";

        // Create elements
        const listItem = document.createElement("li");
        const span = document.createElement("span");
        const deleteBtn = document.createElement("button");

        // Append span and button to list item
        listItem.appendChild(span);
        listItem.appendChild(deleteBtn);

        // Set text content
        span.textContent = itemText;
        deleteBtn.textContent = "Delete";

        // Add list item to the list
        list.appendChild(listItem);

        // Add delete button event
        deleteBtn.addEventListener("click", () => {
          list.removeChild(listItem);
        });

        // Refocus on input
        input.focus();
      }

      // Listen for button click
      addButton.addEventListener("click", addItem);