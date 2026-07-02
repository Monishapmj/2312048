export async function Log(stack, level, packageName, message) {
  const url = "http://localhost:5000/logs";
  const body = {
    stack,
    level,
    package: packageName,
    message,
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error(`[Backend Logger Error] Logging server returned status ${response.status}`);
    }
  } catch (error) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${stack.toUpperCase()}] [${level.toUpperCase()}] [${packageName}] - ${message}`);
  }
}
