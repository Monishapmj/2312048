export const BEARER_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMzEyMDQ4QG5lYy5lZHUuaW4iLCJleHAiOjE3ODI5NzcwMDYsImlhdCI6MTc4Mjk3NjEwNiwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6IjgzYWJmMjE2LWNjYjEtNGRhYS05YjRlLTMyYzkzMDlkMjdlZiIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6Im1vbmlzaGEiLCJzdWIiOiI0MTZkZDQwNi0yMzllLTRiOWEtOWI0NC02MjhjMDU1NzFkMTQifSwiZW1haWwiOiIyMzEyMDQ4QG5lYy5lZHUuaW4iLCJuYW1lIjoibW9uaXNoYSIsInJvbGxObyI6IjIzMTIwNDgiLCJhY2Nlc3NDb2RlIjoiRVJ6VXl4IiwiY2xpZW50SUQiOiI0MTZkZDQwNi0yMzllLTRiOWEtOWI0NC02MjhjMDU1NzFkMTQiLCJjbGllbnRTZWNyZXQiOiJGVGFYZUdjYWFjTmNEbUVUIn0.xVxPtz9XWER2xN6e5BgW5GItcsW8crV3DE02cTMeV4g";

export async function Log(stack, level, packageName, message) {
  const url = "http://localhost:5000/logs";

  const body = {
    stack,
    level,
    package: packageName,
    message,
  };

  try {
    if (!BEARER_TOKEN) {
      console.warn(`[Logger Warning] Bearer token not provided. Log not sent to server:`, body);
      return;
    }

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${BEARER_TOKEN}`,
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error(`[Logger Error] Failed to send log to server: Status ${response.status}`);
    }
  } catch (error) {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${stack.toUpperCase()}] [${level.toUpperCase()}] [${packageName}] - ${message}`);
  }
}
