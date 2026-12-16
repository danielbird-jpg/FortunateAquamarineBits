# Ultimate Financial Advisor 2026

## Overview
A console-based AI-powered financial advisor that helps users with credit scores, investments, budgeting, and financial planning. It uses OpenAI GPT-4o for intelligent responses and Tavily for real-time web search.

## Features
- Intent detection (rejects vague queries)
- Credit score simulator with 6-month ASCII projection chart
- Risk assessment for investment decisions
- Real-time market/regulatory data via Tavily search
- Final advisory synthesis via GPT-4o

## Architecture
- `main.py` — single-file Python console application

## Required Environment Secrets
- `OPENAI_API_KEY` — OpenAI API key for GPT-4o
- `TAVILY_API_KEY` — Tavily API key for real-time web search

## Running
The app runs as a console workflow. It prompts the user interactively for their financial question and any relevant budget/risk data.

## Dependencies
- `requests` (pip) — HTTP calls to OpenAI and Tavily APIs
- Python 3.11

## Netlify Web App

Netlify serves `templates/index.html` at `/` and handles `/api/check_intent` and `/api/advise` with a Netlify Function. Run `netlify dev --port 8889` from the repository root to test the web app locally. The Python console app and Flask development server remain separate.

The deployed function uses GPT-4o through the OpenAI SDK and Netlify AI Gateway. Live market context is optional: the function uses Tavily when `TAVILY_API_KEY` is available to it and otherwise answers without live search data.
