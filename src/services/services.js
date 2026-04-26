import axiosInstance from "./axiosInstance";

export async function delectText(text) {
  try {
    const response = await axiosInstance.post("/detect-text", { text });
    return response.data;
  } catch (error) {
    console.error("Error detecting text: ", error);
    throw error;
  }
}

export async function paraphraseText(text) {
  try {
    const response = await axiosInstance.post("/paraphraser?raw=true", {
      text,
    });
    return response.data; // Return the paraphrased content from the API response
  } catch (error) {
    console.error("Error during paraphrasing: ", error);
    throw error; // Propagate the error to be handled by the calling function
  }
}

export async function checkGrammar(text) {
  try {
    const response = await axiosInstance.post("/grammar-checker", { text });
    return response.data;
  } catch (error) {
    console.error("Error during grammar check: ", error);
    throw error;
  }
}
