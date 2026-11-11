import json
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

directory = Path(sys.argv[1] if len(sys.argv) > 1 else "reports/web-wasm-20261110")
data = json.loads((directory / "results.json").read_text())
cases = data["comparisons"]
labels = [f"{case['fixture']} / {case['options']['operation']}" for case in cases]
positions = np.arange(len(cases))
figure, axis = plt.subplots(figsize=(12, 7.5), layout="constrained")
axis.barh(positions - .18, [case["nativeWarmMs"]["p50"] for case in cases], height=.34, label="Native Rust core", color="#337ab7")
axis.barh(positions + .18, [case["wasmWarmMs"]["p50"] for case in cases], height=.34, label="Browser WASM worker", color="#d17b33")
axis.set_yticks(positions, labels)
axis.invert_yaxis()
axis.set_xscale("log")
axis.set_xlabel("Warm median latency in milliseconds, logarithmic scale")
axis.set_title("Identical fixtures and processing parameters, 5 warm samples per case")
axis.grid(axis="x", alpha=.2)
axis.set_axisbelow(True)
axis.legend()
figure.savefig(directory / "latency.png", dpi=180)
plt.close(figure)

stress = data["stress"]
figure, axes = plt.subplots(4, 2, figsize=(13, 12), layout="constrained")
for index, (axis, case) in enumerate(zip(axes.flat, stress)):
    samples = case["samples"]
    times = [(sample["time"] - samples[0]["time"]) / 1000 for sample in samples]
    memory = [sample["rssBytes"] / 1024 ** 2 for sample in samples]
    axis.plot(times, memory, color="#337ab7", linewidth=1.5)
    axis.fill_between(times, memory, alpha=.1, color="#337ab7")
    axis.set_title(f"Case {index + 1} / {len(case['rows'])} requests / queue {case['concurrency']}")
    axis.set_xlabel("Elapsed seconds")
    axis.set_ylabel("Isolated Chrome process-family RSS sum, MiB")
    axis.set_ylim(0, 2100)
    axis.grid(alpha=.2)
for axis in list(axes.flat)[len(stress):]:
    axis.set_visible(False)
figure.suptitle("Observed process-family memory at 500 ms intervals, shared pages may be counted repeatedly")
figure.savefig(directory / "memory.png", dpi=160)
plt.close(figure)
(directory / "plot-environment.json").write_text(json.dumps({"matplotlib": matplotlib.__version__, "numpy": np.__version__}, indent=2))
