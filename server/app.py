import sqlite3
import json
import os
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app)

# --- 配置上传 ---
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'static', 'uploads')
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = 1 * 1024 * 1024 * 1024 

ALLOWED_EXTENSIONS = {'mp4', 'webm', 'ogg'}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def get_db_connection():
    conn = sqlite3.connect('database.db')
    conn.row_factory = sqlite3.Row
    return conn

# --- 新增：通用内容管理 API (Settings, News, Products) ---
@app.route('/api/content/<key>', methods=['GET'])
def get_content(key):
    """根据 key 获取内容 (如 company_info, news)"""
    conn = get_db_connection()
    try:
        row = conn.execute('SELECT value FROM app_content WHERE key = ?', (key,)).fetchone()
        if row:
            return jsonify(json.loads(row['value']))
        return jsonify(None) # 如果没有数据，返回 null
    except Exception as e:
        print(f"Error fetching content {key}: {e}")
        return jsonify(None), 500
    finally:
        conn.close()

@app.route('/api/content/<key>', methods=['POST'])
def save_content(key):
    """保存内容"""
    if not request.json:
        return jsonify({'error': 'Missing JSON body'}), 400
        
    data = request.json
    conn = get_db_connection()
    try:
        # 使用 REPLACE INTO 实现 "存在即更新，不存在即插入"
        conn.execute('REPLACE INTO app_content (key, value) VALUES (?, ?)', (key, json.dumps(data)))
        conn.commit()
        return jsonify({'status': 'success'})
    except Exception as e:
        print(f"Error saving content {key}: {e}")
        return jsonify({'error': str(e)}), 500
    finally:
        conn.close()

# --- 之前的上传与文件服务接口 ---
@app.route('/static/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        file_url = f"http://localhost:5000/static/uploads/{filename}"
        return jsonify({'url': file_url})
    return jsonify({'error': 'File type not allowed'}), 400

@app.route('/api/market-data', methods=['GET'])
def get_market_data():
    conn = get_db_connection()
    data = {}
    try:
        for category in ['cold', 'hot', 'scrap']:
            row = conn.execute(
                'SELECT * FROM market_data WHERE category = ? ORDER BY date DESC, id DESC LIMIT 1',
                (category,)
            ).fetchone()
            if row:
                data[category] = {
                    'title': f'{category.capitalize()} Market',
                    'date': row['date'],
                    'items': json.loads(row['json_data'])
                }
            else:
                data[category] = None
    except Exception as e:
        print(f"DB Error: {e}")
        return jsonify({})
    finally:
        conn.close()
    return jsonify(data)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)