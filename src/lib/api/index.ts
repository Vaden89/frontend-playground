export async function CustomFetch(url: string) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.blob();
    return data;
  } catch (error) {
    console.log("Error:", error);
  }
}
