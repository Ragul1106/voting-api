from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# In-memory candidates + votes
candidates = {
    "Alice": 0,
    "Bob": 0,
    "Charlie": 0
}

@app.route("/")
def index():
    return render_template("index.html", candidates=candidates)

# Vote API
@app.route("/api/vote", methods=["POST"])
def vote():
    data = request.get_json()
    name = data.get("candidate")
    if name in candidates:
        candidates[name] += 1
        return jsonify({"message": f"Vote added for {name}"})
    return jsonify({"error": "Invalid candidate"}), 400

# Results API
@app.route("/api/results", methods=["GET"])
def results():
    return jsonify(candidates)

if __name__ == "__main__":
    app.run(debug=True)
