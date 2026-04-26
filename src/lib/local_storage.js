// Store data in localStorage
function storeJsonDataInLocalStorage(key, data) {
  try {
    const jsonData = JSON.stringify(data); // Convert the data to a JSON string
    localStorage.setItem(key, jsonData); // Store the data with the key "plagiarism_data"
  } catch (error) {
    console.error("Error storing data in localStorage:", error);
  }
}

function storeListJsonDataInLocalStorage(key, newData) {
  try {
    // Retrieve existing data (if any)
    let existingData = localStorage.getItem(key);
    let dataArray = existingData ? JSON.parse(existingData) : [];

    // Add the new response to the list
    dataArray.push(newData);

    // Convert the updated list back to JSON string and store it
    localStorage.setItem(key, JSON.stringify(dataArray));
  } catch (error) {
    console.error("Error storing data in localStorage:", error);
  }
}

function getListJsonDataFromLocalStorage(key) {
  try {
    const jsonData = localStorage.getItem(key);
    return jsonData ? JSON.parse(jsonData) : []; // Return an array if data exists, else an empty array
  } catch (error) {
    console.error("Error retrieving data from localStorage:", error);
    return [];
  }
}

// Get data from localStorage
function getJsonDataFromLocalStorage(key) {
  try {
    const jsonData = localStorage.getItem(key); // Retrieve the data using the key "plagiarism_data"
    if (jsonData) {
      const data = JSON.parse(jsonData); // Parse the JSON string back into an object

      return data;
    } else {
      console.log("No data found in localStorage");
      return null;
    }
  } catch (error) {
    console.error("Error getting data from localStorage:", error);
    return null;
  }
}

// Remove data from localStorage
function removeDataFromLocalStorage(key) {
  try {
    localStorage.removeItem(key); // Remove the data with the key "plagiarism_data"
  } catch (error) {
    console.error("Error removing data from localStorage:", error);
  }
}

export {
  storeJsonDataInLocalStorage,
  getJsonDataFromLocalStorage,
  removeDataFromLocalStorage,
  storeListJsonDataInLocalStorage,
  getListJsonDataFromLocalStorage,
};
