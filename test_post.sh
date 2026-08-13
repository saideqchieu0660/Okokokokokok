curl -s -X POST http://localhost:3000/api/automation/format-card \
  -H "Content-Type: application/json" \
  -d '{"front": "Test", "back": "Test back"}'
