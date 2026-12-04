"""Serve the two reference point datasets with the Python standard library."""
import argparse
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parent

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == '/maps_points':
            mode = parse_qs(url.query).get('place_by', ['coordinates'])
            if mode not in (['coordinates'], ['city']):
                self.send_error(400, 'Select coordinates or city')
                return
            asset = ROOT / 'data' / (mode[0] + '.json')
        elif url.path in ('/widgets.json', '/apps.json'):
            asset = ROOT / url.path[1:]
        else:
            self.send_error(404)
            return
        body = asset.read_bytes()
        self.send_response(200)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--bind', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=8765)
    args = parser.parse_args()
    ThreadingHTTPServer((args.bind, args.port), Handler).serve_forever()
