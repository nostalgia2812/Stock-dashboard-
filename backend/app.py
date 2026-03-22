from flask import Flask, request, jsonify
from flask_cors import CORS
import yfinance as yf
import os

app = Flask(__name__)
CORS(app)

@app.route('/health')
def health():
    """Health check endpoint for Docker healthchecks"""
    return jsonify({'status': 'healthy'}), 200

@app.route('/api/search')
def search():
    symbol = request.args.get('symbol')
    if not symbol:
        return jsonify({'error': 'No symbol provided'}), 400
    stock = yf.Ticker(symbol)
    info = stock.info
    return jsonify({'info': info})

@app.route('/api/quote')
def quote():
    symbol = request.args.get('symbol')
    if not symbol:
        return jsonify({'error': 'No symbol provided'}), 400
    try:
        stock = yf.Ticker(symbol)
        price = stock.history(period='1d')
        return jsonify({'price': price['Close'][-1] if not price.empty else None})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/')
def index():
    """Root endpoint"""
    return jsonify({
        'app': 'Stock Dashboard API',
        'version': '1.0.0',
        'endpoints': {
            'health': '/health',
            'quote': '/api/quote?symbol=AAPL',
            'search': '/api/search?symbol=AAPL'
        }
    }), 200

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    debug = os.getenv('FLASK_DEBUG', 'False') == 'True'
    port = int(os.getenv('FLASK_PORT', 5000))
    app.run(debug=debug, host='0.0.0.0', port=port)
