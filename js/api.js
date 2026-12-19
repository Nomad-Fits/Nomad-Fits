





// waxii code ah ee uu api gu leeyhy baynu halkan ku qoraynaa// Nomad Fits - API



const API_URL = "https://fakestoreapi.com";

async function requestJson(endpoint) {
  const url = `${API_URL}${endpoint}`;
  const response = await fetch(url);
  const rawText = await response.text();

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} (${response.statusText}) for ${url}`);
  }

  if (!rawText.trim()) {
    throw new Error(`Empty response body from ${url}`);
  }

  return JSON.parse(rawText);
}

async function getAllProducts() {
  try {
    return await requestJson("/products");
  } catch (error) {
    console.error("getAllProducts error:", error.message);
    throw error;
  }
}

async function getProductById(id) {
  try {
    return await requestJson(`/products/${id}`);
  } catch (error) {
    console.error("getProductById error:", error.message);
    throw error;
  }
}


getAllProducts().then((items) => console.log("Count:", items.length, items[0]));
