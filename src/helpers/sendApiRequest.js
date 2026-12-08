export const sendApiRequest = async ({
  api_url = "",
  method = "GET",
  data = null,
}) => {
  try {
    if (!api_url) {
      throw new Error("API URL is required");
    }

    const response = await fetch(api_url, {
      method: method.toUpperCase(),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body:
        data && !["GET", "HEAD"].includes(method.toUpperCase())
          ? JSON.stringify(data)
          : undefined,
    });

    const responseData = await response.json();

    if (!response.ok) {
      throw new Error(
        responseData?.message ||
          responseData?.error ||
          `API Error: ${response.status}`,
      );
    }

    return {
      success: true,
      status: response.status,
      data: responseData,
    };
  } catch (error) {
    console.error("API Request Error:", error);

    return {
      success: false,
      status: error.status || null,
      data: null,
      message: error.message || "Something went wrong",
    };
  }
};
