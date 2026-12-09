import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
  try {
    let token = socket.handshake.auth?.token;

    // Read token from cookies if not provided in handshake
    if (!token) {
      const cookieHeader = socket.handshake.headers.cookie || "";

      const cookies = Object.fromEntries(
        cookieHeader.split(";").filter(Boolean).map((item) => {
          const [key, ...value] = item.trim().split("=");

          return [key, decodeURIComponent(value.join("="))];
        })
      );

      token = cookies.token;
    }

    if (!token) {
      return next(new Error("Authentication required"));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    socket.user = decoded;

    next();
  } catch (error) {
    console.error("Socket authentication failed:", error.message);
    next(new Error("Invalid or expired token"));
  }
};

export default socketAuth;