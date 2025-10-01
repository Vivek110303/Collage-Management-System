from flask import Flask, render_template, request, redirect, session, g
import sqlite3
import uuid

app = Flask(__name__)
app.secret_key = 'your_secret_key'
DATABASE = 'users.db'

def get_db():
    db = getattr(g, '_database', None)
    if db is None:
        db = g._database = sqlite3.connect(DATABASE, check_same_thread=False)
        db.row_factory = sqlite3.Row
    return db

def init_db():
    with get_db() as db:
        db.execute('''CREATE TABLE IF NOT EXISTS users (
                        id TEXT PRIMARY KEY,
                        name TEXT,
                        email TEXT UNIQUE,
                        password TEXT,
                        role TEXT)''')
        db.execute('''CREATE TABLE IF NOT EXISTS logins (
                        user_id TEXT,
                        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP)''')

def add_login_record(user_id):
    with get_db() as db:
        db.execute("INSERT INTO logins (user_id) VALUES (?)", (user_id,))
        db.commit()

@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        password = request.form['password']
        role = request.form['role']
        user_id = str(uuid.uuid4())[:8]  # Generate unique user ID

        try:
            with get_db() as db:
                db.execute("INSERT INTO users (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)",
                    (user_id, name, email, password, role))
                db.commit()
            return "Signup successful! Your ID: " + user_id
        except sqlite3.IntegrityError:
            return "Email already registered!"

    return render_template('signup.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']

        with get_db() as db:
            user = db.execute("SELECT * FROM users WHERE email=? AND password=?", (email, password)).fetchone()

        if user:
            session['user_id'] = user['id']
            session['role'] = user['role']
            add_login_record(user['id'])
            return "Login successful! Welcome, " + user['name']
        else:
            return "Invalid email or password!"

    return render_template('login.html')

@app.route('/admin', methods=['GET'])
def admin():
    if 'user_id' not in session or session.get('role') != 'admin':
        return "Access Denied!"
    
    with get_db() as db:
        users = db.execute("SELECT * FROM users").fetchall()
        logins = db.execute("SELECT * FROM logins").fetchall()
    
    return render_template('admin.html', users=users, logins=logins)

@app.teardown_appcontext
def close_connection(exception):
    db = getattr(g, '_database', None)
    if db is not None:
        db.close()

if __name__ == '__main__':
    init_db()
    app.run(debug=True)
