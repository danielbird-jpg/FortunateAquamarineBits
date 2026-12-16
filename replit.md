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
