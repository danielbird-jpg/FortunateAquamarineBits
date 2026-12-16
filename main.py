import requests
import json
import os

# --- CONFIGURATION ---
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
        response = requests.post(url, headers=headers, json=data, timeout=15)
        response.raise_for_status()
        return response.json()['choices'][0]['message']['content']
    except Exception as e:
        return "VAGUE"

def get_web_search(query):
    url = "https://api.tavily.com/search"
    payload = {"api_key": TAVILY_API_KEY, "query": query, "search_depth": "advanced", "max_results": 4}
    try:
        response = requests.post(url, json=payload, timeout=10)
        results = response.json().get('results', [])
        return "\n".join([f"Source: {r['url']}\nContent: {r['content']}" for r in results])
    except:
        return "No real-time data found."

def print_growth_chart(start_score, monthly_points):
    print("\n--- 6-MONTH CREDIT PROJECTION (ASCII) ---")
    current_val = start_score
    months = ["Now", "M1", "M2", "M3", "M4", "M5", "M6"]
    
    for i, month in enumerate(months):
        if i > 0: current_val += monthly_points
        bar_length = int((max(current_val, 300) - 300) / 10)
        bar = "█" * bar_length
        print(f"{month:4} | {bar} {int(current_val)}")
    print("-" * 50)

def run_risk_assessment():
    print("\n--- RISK ASSESSMENT ---")
    q1 = input("Time Horizon? (Short/Mid/Long): ")
    q2 = input("Reaction to a 20% market drop? (Sell/Wait/Buy): ")
    return f"Risk Profile: Horizon: {q1}, Strategy: {q2}."

def run_budget_and_sim():
    print("\n--- BUDGET & CREDIT SIMULATOR ---")
    try:
        income = float(input("Monthly Take-Home Pay ($): "))
        debt = float(input("Total Credit Card Balances ($): "))
        limit = float(input("Total Credit Limits ($): "))
        score = int(input("Current Credit Score: "))
        
        utilization = (debt / limit) * 100
        monthly_gain = 8 if utilization > 30 else (4 if utilization > 10 else 2)
        
        print_growth_chart(score, monthly_gain)
        return f"Income: {income}, Debt: {debt}, Util: {utilization}%, Monthly Gain: +{monthly_gain}"
    except ValueError:
        return "Budget/Sim data skipped."

def main():
    if not OPENAI_API_KEY:
        print("[ERROR]: OPENAI_API_KEY is not set. Please add it to your environment secrets.")
        return
    if not TAVILY_API_KEY:
        print("[ERROR]: TAVILY_API_KEY is not set. Please add it to your environment secrets.")
        return

    print("==============================================")
    print("  ULTIMATE FINANCIAL ADVISOR 2026 (REPLIT)")
    print("==============================================")
    
    user_query = input("\nAsk about credit, stocks, or your financial future: ")
    if not user_query.strip(): return

    # STEP 1: Intent Check
    intent_check = ask_llm(f"Is '{user_query}' specific? Reply ONLY 'CLEAR' or 'VAGUE'.")
    if "VAGUE" in intent_check.upper():
        print("\n[SYSTEM]: What is it you are actually wanting to know about a credit score or investment?")
        return

    # STEP 2: Contextual Modules
    budget_sim_info = ""
    risk_info = ""
    
    query_lower = user_query.lower()
    if any(x in query_lower for x in ["score", "pay off", "afford", "budget", "credit"]):
        budget_sim_info = run_budget_and_sim()
        
    if any(x in query_lower for x in ["stock", "invest", "crypto", "retirement"]):
        risk_info = run_risk_assessment()

    # STEP 3: Real-time Search & Synthesis
    print("\n[SYSTEM]: Scanning 2026 markets and regulations...")
    context = get_web_search(user_query)
    
    final_prompt = f"Context: {context}\nBudget/Credit: {budget_sim_info}\nRisk: {risk_info}\nUser Question: {user_query}"
    answer = ask_llm(final_prompt, system_msg="You are a 2026 Certified Financial AI Planner. Reference any charts or budget data provided.")
    
    print(f"\n--- FINAL ADVISORY ---\n{answer}")
    print("\nDISCLAIMER: This is not professional financial advice.")

if __name__ == "__main__":
    main()
