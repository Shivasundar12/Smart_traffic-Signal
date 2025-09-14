# import os
# import argparse
# import json
# from pathlib import Path

# import numpy as np

# try:
#     import onnx
#     import onnxruntime as ort
#     import skl2onnx  # type: ignore
#     from skl2onnx import convert_sklearn  # type: ignore
#     from skl2onnx.common.data_types import FloatTensorType  # type: ignore
#     from sklearn.ensemble import RandomForestRegressor  # type: ignore
#     from sklearn.model_selection import train_test_split  # type: ignore
#     from sklearn.metrics import mean_absolute_error  # type: ignore
# except Exception as exc:
#     raise SystemExit(
#         "Please install training deps: pip install -r ml/requirements.txt"
#     ) from exc


# def generate_synthetic_data(num_samples: int = 5000, seed: int = 42):
#     rng = np.random.default_rng(seed)
#     # Example traffic features: hour, weekday, precipitation, temperature, event_flag
#     hour = rng.integers(0, 24, size=(num_samples, 1))
#     weekday = rng.integers(0, 7, size=(num_samples, 1))
#     precipitation = rng.random((num_samples, 1))
#     temperature = rng.normal(20, 10, size=(num_samples, 1))
#     event_flag = rng.integers(0, 2, size=(num_samples, 1))

#     X = np.hstack([hour, weekday, precipitation, temperature, event_flag]).astype(np.float32)

#     # Target: predicted congestion index [0..100] as a function of features
#     y = (
#         25
#         + 3.5 * precipitation[:, 0]
#         + 1.2 * (hour[:, 0] - 8).clip(min=0)
#         + 8.0 * ((weekday[:, 0] >= 1) & (weekday[:, 0] <= 5))
#         + 12.0 * event_flag[:, 0]
#         - 0.3 * (temperature[:, 0] - 20)
#         + rng.normal(0, 3, size=num_samples)
#     ).astype(np.float32)

#     y = y.clip(0, 100)
#     return X, y


# def train_and_export(output_dir: Path, model_name: str = "traffic_congestion_rf"):
#     X, y = generate_synthetic_data()
#     X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)

#     model = RandomForestRegressor(n_estimators=150, random_state=42)
#     model.fit(X_train, y_train)

#     preds = model.predict(X_val)
#     mae = mean_absolute_error(y_val, preds)
#     metrics = {"mae": float(mae)}

#     initial_type = [("input", FloatTensorType([None, X.shape[1]]))]
#     onnx_model = convert_sklearn(model, initial_types=initial_type, target_opset=13)

#     output_dir.mkdir(parents=True, exist_ok=True)
#     onnx_path = output_dir / f"{model_name}.onnx"
#     with open(onnx_path, "wb") as f:
#         f.write(onnx_model.SerializeToString())

#     with open(output_dir / f"{model_name}.metrics.json", "w", encoding="utf-8") as f:
#         json.dump(metrics, f, indent=2)

#     print(f"Exported ONNX model to {onnx_path}")
#     print(f"Validation MAE: {mae:.3f}")


# def main():
#     parser = argparse.ArgumentParser(description="Train and export ONNX model for traffic congestion.")
#     parser.add_argument("--output", default=str(Path(__file__).parent / "models"), help="Output directory for ONNX model")
#     parser.add_argument("--name", default="traffic_congestion_rf", help="Model base name")
#     args = parser.parse_args()

#     output_dir = Path(args.output)
#     train_and_export(output_dir=output_dir, model_name=args.name)


# if __name__ == "__main__":
#     main()

import os
import argparse
import json
from pathlib import Path

import numpy as np
import pandas as pd  # <-- NEW

try:
    import onnx
    import onnxruntime as ort
    import skl2onnx  # type: ignore
    from skl2onnx import convert_sklearn  # type: ignore
    from skl2onnx.common.data_types import FloatTensorType  # type: ignore
    from sklearn.ensemble import RandomForestRegressor  # type: ignore
    from sklearn.model_selection import train_test_split  # type: ignore
    from sklearn.metrics import mean_absolute_error  # type: ignore
except Exception as exc:
    raise SystemExit(
        "Please install training deps: pip install -r ml/requirements.txt"
    ) from exc


def generate_synthetic_data(num_samples: int = 5000, seed: int = 42):
    rng = np.random.default_rng(seed)
    # Example traffic features
    hour = rng.integers(0, 24, size=(num_samples, 1))
    weekday = rng.integers(0, 7, size=(num_samples, 1))
    precipitation = rng.random((num_samples, 1))
    temperature = rng.normal(20, 10, size=(num_samples, 1))
    event_flag = rng.integers(0, 2, size=(num_samples, 1))

    X = np.hstack([hour, weekday, precipitation, temperature, event_flag]).astype(np.float32)

    # Target: congestion index
    y = (
        25
        + 3.5 * precipitation[:, 0]
        + 1.2 * (hour[:, 0] - 8).clip(min=0)
        + 8.0 * ((weekday[:, 0] >= 1) & (weekday[:, 0] <= 5))
        + 12.0 * event_flag[:, 0]
        - 0.3 * (temperature[:, 0] - 20)
        + rng.normal(0, 3, size=num_samples)
    ).astype(np.float32)

    y = y.clip(0, 100)
    return X, y


def save_dataset_csv(X, y, output_dir: Path, filename: str = "synthetic_traffic_dataset.csv"):
    """Save dataset to CSV for judges/demo"""
    df = pd.DataFrame(
        X,
        columns=["hour", "weekday", "precipitation", "temperature", "event_flag"]
    )
    df["congestion_index"] = y
    output_dir.mkdir(parents=True, exist_ok=True)
    csv_path = output_dir / filename
    df.to_csv(csv_path, index=False)
    print(f"Saved synthetic dataset to {csv_path}")


def train_and_export(output_dir: Path, model_name: str = "traffic_congestion_rf"):
    X, y = generate_synthetic_data()
    save_dataset_csv(X, y, output_dir=output_dir.parent / "data")  # Save CSV in ml/../data

    X_train, X_val, y_train, y_val = train_test_split(X, y, test_size=0.2, random_state=42)

    model = RandomForestRegressor(n_estimators=150, random_state=42)
    model.fit(X_train, y_train)

    preds = model.predict(X_val)
    mae = mean_absolute_error(y_val, preds)
    metrics = {"mae": float(mae)}

    initial_type = [("input", FloatTensorType([None, X.shape[1]]))]
    onnx_model = convert_sklearn(model, initial_types=initial_type, target_opset=13)

    output_dir.mkdir(parents=True, exist_ok=True)
    onnx_path = output_dir / f"{model_name}.onnx"
    with open(onnx_path, "wb") as f:
        f.write(onnx_model.SerializeToString())

    with open(output_dir / f"{model_name}.metrics.json", "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2)

    print(f"Exported ONNX model to {onnx_path}")
    print(f"Validation MAE: {mae:.3f}")


def main():
    parser = argparse.ArgumentParser(description="Train and export ONNX model for traffic congestion.")
    parser.add_argument("--output", default=str(Path(__file__).parent / "models"), help="Output directory for ONNX model")
    parser.add_argument("--name", default="traffic_congestion_rf", help="Model base name")
    args = parser.parse_args()

    output_dir = Path(args.output)
    train_and_export(output_dir=output_dir, model_name=args.name)


if __name__ == "__main__":
    main()


