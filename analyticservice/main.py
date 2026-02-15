from fastapi import FastAPI
from pymongo import MongoClient
from datetime import datetime
import os

app = FastAPI()

client = MongoClient(os.getenv("MONGO_URI"))
db = client["quicktask"]
tasks = db["tasks"]

@app.get("/user-stats/{user_id}")
def user_stats(user_id: str):
    total = tasks.count_documents({"user": user_id})
    completed = tasks.count_documents({"user": user_id, "status": "Completed"})
    pending = total - completed

    return {
        "total_tasks": total,
        "completed": completed,
        "pending": pending,
        "completion_rate": (completed/total*100) if total else 0
    }

@app.get("/productivity/{user_id}")
def productivity(user_id: str):
    pipeline = [
        {"$match": {"user": user_id, "status": "Completed"}},
        {"$group": {
            "_id": {"$month": "$updatedAt"},
            "count": {"$sum": 1}
        }}
    ]
    result = list(tasks.aggregate(pipeline))
    return result
