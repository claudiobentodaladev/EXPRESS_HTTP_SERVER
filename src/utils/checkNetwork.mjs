import os from "os";
export const checkNetwork = () => {
    const interfaces = os.networkInterfaces();

    for (const name in interfaces) {
        for (const net of interfaces[name]) {
            if (net.family === "IPv4" && !net.internal) return true;
        }
    }
    return false;
}