from flask import Flask, render_template, request, jsonify, session
import requests
import os
import json

app = Flask(__name__)
app.secret_key = os.urandom(24)

OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY", "")
TAVILY_API_KEY = os.environ.get("TAVILY_API_KEY", "")

def ask_llm(prompt, system_msg="You are a financial expert."):
    url = "https://api.openai.com/v1/chat/completions"
    headers = {"Authorization": f"Bearer {OPENAI_API_KEY}", "Content-Type": "application/json"}
    data = {
        "model": "gpt-4o",
        "messages": [{"role": "system", "content": system_msg}, {"role": "user", "content": prompt}]
    }
    try:
        response = requests.post(url, headers=headers, json=data, timeout=30)
        response.raise_for_status()
        return response.json()['choices'][0]['message']['content']
    except Exception as e:
        return f"Error contacting AI: {str(e)}"

def get_web_search(query):
    url = "https://api.tavily.com/search"
    payload = {"api_key": TAVILY_API_KEY, "query": query, "search_depth": "advanced", "max_results": 4}
    try:
        response = requests.post(url, json=payload, timeout=15)
        results = response.json().get('results', [])
        return "\n".join([f"Source: {r['url']}\nContent: {r['content']}" for r in results])
    except:
        return "No real-time data found."

def build_credit_projection(start_score, monthly_points):
    months = ["Now", "M1", "M2", "M3", "M4", "M5", "M6"]
    data = []
    current = start_score
    for i, month in enumerate(months):
        if i > 0:
            current += monthly_points
        data.append({"month": month, "score": int(current)})
    return data

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/check_intent", methods=["POST"])
def check_intent():
    user_query = request.json.get("query", "")
    if not user_query.strip():
        return jsonify({"intent": "empty"})
    query_lower = user_query.lower()
    needs_budget = any(x in query_lower for x in ["score", "pay off", "afford", "budget", "credit"])
    needs_risk = any(x in query_lower for x in ["stock", "invest", "crypto", "retirement"])
    intent_check = ask_llm(f"Is '{user_query}' a specific financial question? Reply ONLY 'CLEAR' or 'VAGUE'.")
    if "VAGUE" in intent_check.upper():
        return jsonify({"intent": "vague"})
    return jsonify({"intent": "clear", "needs_budget": needs_budget, "needs_risk": needs_risk})

@app.route("/api/advise", methods=["POST"])
def advise():
    data = request.json
    user_query = data.get("query", "")
    budget_data = data.get("budget_data", None)
    risk_data = data.get("risk_data", None)

    budget_sim_info = ""
    chart_data = None

    if budget_data:
        try:
            income = float(budget_data["income"])
            debt = float(budget_data["debt"])
            limit = float(budget_data["limit"])
            score = int(budget_data["score"])
            utilization = (debt / limit) * 100
            monthly_gain = 8 if utilization > 30 else (4 if utilization > 10 else 2)
            chart_data = build_credit_projection(score, monthly_gain)
            budget_sim_info = f"Income: ${income}/mo, Debt: ${debt}, Credit Limit: ${limit}, Utilization: {utilization:.1f}%, Est. Monthly Score Gain: +{monthly_gain} pts"
        except (ValueError, KeyError, ZeroDivisionError):
            budget_sim_info = "Budget data could not be processed."

    risk_info = ""
    if risk_data:
        risk_info = f"Risk Profile — Time Horizon: {risk_data.get('horizon')}, Market Drop Strategy: {risk_data.get('strategy')}"

    context = get_web_search(user_query)
    final_prompt = (
        f"Real-time context:\n{context}\n\n"
        f"Budget/Credit info: {budget_sim_info}\n"
        f"Risk info: {risk_info}\n\n"
        f"User question: {user_query}"
    )
    answer = ask_llm(
        final_prompt,
        system_msg="You are a 2026 Certified Financial AI Planner. Give clear, structured advice. Reference any budget or risk data provided. Use markdown formatting."
    )

    return jsonify({"answer": answer, "chart_data": chart_data, "budget_summary": budget_sim_info})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
