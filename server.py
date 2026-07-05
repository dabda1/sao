# -*- coding: utf-8 -*-
import sys
import os
import json
import subprocess

# Auto-install Flask if missing to ensure zero-setup execution
try:
    from flask import Flask, jsonify, request, send_from_directory
except ImportError:
    print("Flask is not installed. Installing Flask library...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "flask"])
        from flask import Flask, jsonify, request, send_from_directory
    except Exception as e:
        print(f"Failed to auto-install Flask: {e}. Please run 'pip install flask' manually.")
        sys.exit(1)

app = Flask(__name__, static_folder='.')
DB_FILE = os.path.join(os.path.dirname(__file__), 'data.json')

# Helper: Read JSON database
def read_db():
    if not os.path.exists(DB_FILE):
        # Empty database fallback
        return {"customers": [], "tasks": [], "activities": [], "messages": []}
    with open(DB_FILE, 'r', encoding='utf-8') as f:
        return json.load(f)

# Helper: Write JSON database
def write_db(data):
    with open(DB_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

# Serve Frontend Pages
@app.route('/')
def index_redirect():
    # Default landing is the login page
    return send_from_directory('.', 'login.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# API: Authentication
@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.json or {}
    username = data.get('username', '').strip()
    password = data.get('password', '').strip()

    # Admin Auth
    if username.lower() == 'admin' and password == 'admin123':
        return jsonify({
            "status": "success",
            "role": "admin",
            "name": "أحمد الهادي",
            "redirect": "index.html"
        })

    # Customer Auth
    db = read_db()
    customers = db.get('customers', [])
    for cust in customers:
        if cust.get('email', '').strip().lower() == username.lower() and password == cust.get('password', 'password123'):
            return jsonify({
                "status": "success",
                "role": "customer",
                "id": cust['id'],
                "name": cust['name'],
                "redirect": "customer_portal.html"
            })

    return jsonify({
        "status": "error",
        "message_ar": "اسم المستخدم أو كلمة المرور غير صحيحة",
        "message_en": "Invalid username or password"
    }), 401

# API: Customers CRUD
@app.route('/api/customers', methods=['GET', 'POST'])
def manage_customers():
    db = read_db()
    if request.method == 'GET':
        return jsonify(db.get('customers', []))
    
    elif request.method == 'POST':
        new_cust = request.json
        if not new_cust.get('id'):
            import time
            new_cust['id'] = f"cust-{int(time.time() * 1000)}"
        new_cust['password'] = new_cust.get('password', 'password123') # default password
        new_cust['date'] = new_cust.get('date', '')
        
        db['customers'].append(new_cust)
        write_db(db)
        return jsonify({"status": "success", "customer": new_cust})

@app.route('/api/customers/<cust_id>', methods=['PUT', 'DELETE'])
def detail_customer(cust_id):
    db = read_db()
    customers = db.get('customers', [])
    
    if request.method == 'PUT':
        updated_data = request.json
        for i, cust in enumerate(customers):
            if cust['id'] == cust_id:
                # Merge old and new
                password = cust.get('password', 'password123')
                date = cust.get('date', '')
                customers[i] = updated_data
                customers[i]['id'] = cust_id
                customers[i]['password'] = password
                customers[i]['date'] = date
                db['customers'] = customers
                write_db(db)
                return jsonify({"status": "success", "customer": customers[i]})
        return jsonify({"status": "error", "message": "Customer not found"}), 404
        
    elif request.method == 'DELETE':
        db['customers'] = [c for c in customers if c['id'] != cust_id]
        # Clean tasks associated with this customer
        db['tasks'] = [t for t in db.get('tasks', []) if t.get('clientId') != cust_id]
        write_db(db)
        return jsonify({"status": "success"})

# API: Tasks CRUD
@app.route('/api/tasks', methods=['GET', 'POST'])
def manage_tasks():
    db = read_db()
    if request.method == 'GET':
        return jsonify(db.get('tasks', []))
    
    elif request.method == 'POST':
        new_task = request.json
        if not new_task.get('id'):
            import time
            new_task['id'] = f"task-{int(time.time() * 1000)}"
        new_task['completed'] = False
        db['tasks'].append(new_task)
        write_db(db)
        return jsonify({"status": "success", "task": new_task})

@app.route('/api/tasks/<task_id>', methods=['PUT', 'DELETE'])
def detail_task(task_id):
    db = read_db()
    tasks = db.get('tasks', [])
    
    if request.method == 'PUT':
        updated_data = request.json
        for i, task in enumerate(tasks):
            if task['id'] == task_id:
                tasks[i].update(updated_data)
                db['tasks'] = tasks
                write_db(db)
                return jsonify({"status": "success", "task": tasks[i]})
        return jsonify({"status": "error", "message": "Task not found"}), 404
        
    elif request.method == 'DELETE':
        db['tasks'] = [t for t in tasks if t['id'] != task_id]
        write_db(db)
        return jsonify({"status": "success"})

# API: Activities Log
@app.route('/api/activities', methods=['GET', 'POST'])
def manage_activities():
    db = read_db()
    if request.method == 'GET':
        return jsonify(db.get('activities', [])[:15]) # Return latest 15
    elif request.method == 'POST':
        new_act = request.json
        db['activities'].insert(0, new_act) # Add to beginning
        # Cap at 30
        if len(db['activities']) > 30:
            db['activities'].pop()
        write_db(db)
        return jsonify({"status": "success"})

# API: Customer Portal Data retrieval
@app.route('/api/customer-data/<cust_id>', methods=['GET'])
def get_customer_portal_data(cust_id):
    db = read_db()
    customer = None
    for c in db.get('customers', []):
        if c['id'] == cust_id:
            customer = c
            break
            
    if not customer:
        return jsonify({"status": "error", "message": "Customer not found"}), 404
        
    # Get tasks associated with this customer
    tasks = [t for t in db.get('tasks', []) if t.get('clientId') == cust_id]
    
    # Hide password before sending to frontend
    public_customer = dict(customer)
    if 'password' in public_customer:
        del public_customer['password']

    return jsonify({
        "status": "success",
        "customer": public_customer,
        "tasks": tasks
    })

# API: Receive feedback messages from Customers
@app.route('/api/feedback', methods=['POST'])
def post_customer_feedback():
    data = request.json or {}
    cust_id = data.get('clientId')
    feedback_msg = data.get('message', '').strip()
    
    if not cust_id or not feedback_msg:
        return jsonify({"status": "error", "message": "Missing arguments"}), 400
        
    db = read_db()
    # Find client name
    client_name = "عميل مجهول"
    company = ""
    for c in db.get('customers', []):
        if c['id'] == cust_id:
            client_name = c['name']
            company = c['company']
            break
            
    # Add activity
    import time
    activity = {
        "type": "added-customer", # Reuse customer style highlight or we can add custom
        "data": {
            "name": client_name,
            "company": f"{company}: {feedback_msg[:30]}..."
        },
        "time": "الآن"
    }
    
    # Append message in db
    db.setdefault('messages', []).append({
        "clientId": cust_id,
        "message": feedback_msg,
        "date": time.strftime('%Y-%m-%d')
    })
    
    db['activities'].insert(0, activity)
    write_db(db)
    return jsonify({"status": "success"})

if __name__ == '__main__':
    print("--------------------------------------------------")
    print(" ApexCRM Python Web Server Starting...")
    print(" Access local Admin: http://127.0.0.1:5000/index.html")
    print(" Access Login Page:  http://127.0.0.1:5000/login.html")
    print("--------------------------------------------------")
    app.run(host='0.0.0.0', port=5000, debug=True)
