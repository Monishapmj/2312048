import fs from "fs";
import path from "path";

export async function createLog(req, res) {
  try {
    const { stack, level, package: pkg, message } = req.body;

    if (!stack || !level || !pkg || !message) {
      return res.status(400).json({
        error: "Bad Request. Required fields: stack, level, package, message.",
      });
    }

    const timestamp = new Date().toISOString();
    
    const logLine = `[${timestamp}] [${stack.toUpperCase()}] [${level.toUpperCase()}] [${pkg}] - ${message}\n`;

    console.log(logLine.trim());

    const logFilePath = path.join(process.cwd(), "logs.txt");
    fs.appendFile(logFilePath, logLine, (err) => {
      if (err) {
        console.error("[Logging Controller Error] Failed to write to logs.txt file:", err);
      }
    });

    return res.status(201).json({
      message: "Log entry saved successfully",
    });
  } catch (error) {
    console.error("[Logging Controller Error] Unexpected processing failure:", error);
    return res.status(500).json({
      error: "Internal Server Error during log process.",
    });
  }
}
