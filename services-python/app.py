"""VIBEKO auxiliary service starter. Run with: python app.py"""
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/health":
            self.send_error(404)
            return
        body = json.dumps({"service": "VIBEKO Python service", "status": "starter"}).encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8090"))
    print(f"VIBEKO Python service listening on {port}")
    HTTPServer(("0.0.0.0", port), Handler).serve_forever()
