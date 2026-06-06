from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
from sklearn.linear_model import LinearRegression
from sklearn.tree import DecisionTreeRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score
import warnings
warnings.filterwarnings('ignore')

app = Flask(__name__)
CORS(app)

# ── Training Data ──────────────────────────────────────────
# [attendance, internal_marks, assignment_score, behavior_score]
X_train = np.array([
    [85, 78, 80, 90], [90, 88, 92, 95], [70, 65, 60, 75],
    [60, 55, 50, 65], [95, 92, 95, 98], [75, 70, 72, 80],
    [80, 82, 78, 85], [65, 60, 58, 70], [88, 85, 90, 92],
    [72, 68, 65, 78], [55, 50, 48, 60], [92, 90, 88, 94],
    [78, 75, 80, 82], [68, 62, 60, 72], [82, 80, 85, 88],
    [58, 52, 55, 63], [96, 94, 96, 99], [74, 71, 69, 79],
    [86, 83, 84, 89], [64, 59, 57, 68],
])

# GPA out of 10
y_train = np.array([
    7.8, 8.9, 6.5, 5.5, 9.5, 7.0,
    8.2, 6.0, 8.7, 6.8, 5.0, 9.2,
    7.5, 6.2, 8.4, 5.2, 9.7, 7.1,
    8.5, 6.1,
])

# ── Train Models ───────────────────────────────────────────
lr_model  = LinearRegression()
dt_model  = DecisionTreeRegressor(max_depth=5, random_state=42)
rf_model  = RandomForestRegressor(n_estimators=100, random_state=42)

lr_model.fit(X_train, y_train)
dt_model.fit(X_train, y_train)
rf_model.fit(X_train, y_train)

def get_model_accuracies():
    models = {
        'Linear Regression': lr_model,
        'Decision Tree':     dt_model,
        'Random Forest':     rf_model,
    }
    results = {}
    for name, model in models.items():
        preds = model.predict(X_train)
        results[name] = {
            'r2':   round(r2_score(y_train, preds), 4),
            'rmse': round(np.sqrt(mean_squared_error(y_train, preds)), 4),
        }
    return results

# ── Routes ─────────────────────────────────────────────────
@app.route('/')
def health():
    return jsonify({'message': 'ML Service running ✓', 'status': 'ok'})


@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        attendance       = float(data.get('attendance', 75))
        internal_marks   = float(data.get('internal_marks', 70))
        assignment_score = float(data.get('assignment_score', 70))
        behavior_score   = float(data.get('behavior_score', 75))

        X = np.array([[attendance, internal_marks, assignment_score, behavior_score]])

        lr_pred = round(float(lr_model.predict(X)[0]), 2)
        dt_pred = round(float(dt_model.predict(X)[0]), 2)
        rf_pred = round(float(rf_model.predict(X)[0]), 2)

        # Clamp between 0 and 10
        lr_pred = max(0, min(10, lr_pred))
        dt_pred = max(0, min(10, dt_pred))
        rf_pred = max(0, min(10, rf_pred))

        accuracies = get_model_accuracies()
        best_model = max(accuracies, key=lambda m: accuracies[m]['r2'])

        best_pred = {
            'Linear Regression': lr_pred,
            'Decision Tree':     dt_pred,
            'Random Forest':     rf_pred,
        }[best_model]

        # Risk level
        if best_pred >= 8.0:
            risk = 'Low'
        elif best_pred >= 6.0:
            risk = 'Medium'
        else:
            risk = 'High'

        # Placement probability
        if best_pred >= 8.5:
            placement = 95
        elif best_pred >= 7.5:
            placement = 80
        elif best_pred >= 6.5:
            placement = 60
        else:
            placement = 35

        return jsonify({
            'predictions': {
                'linear_regression': lr_pred,
                'decision_tree':     dt_pred,
                'random_forest':     rf_pred,
            },
            'best_model':      best_model,
            'predicted_gpa':   best_pred,
            'risk_level':      risk,
            'placement_prob':  placement,
            'model_accuracy':  accuracies,
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/models', methods=['GET'])
def model_info():
    return jsonify({
        'models':     ['Linear Regression', 'Decision Tree', 'Random Forest'],
        'accuracies': get_model_accuracies(),
    })


if __name__ == '__main__':
    app.run(port=8000, debug=True)