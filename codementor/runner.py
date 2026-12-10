import subprocess
import sys
import tempfile
from pathlib import Path

def run_code(source: str, input_data: str = "", timeout: float = 2.0):
    """Run learner code with a time limit. This is not a security sandbox."""
    with tempfile.TemporaryDirectory() as directory:
        script = Path(directory) / "solution.py"
        script.write_text(source, encoding="utf-8")
        try:
            result = subprocess.run(
                [sys.executable, "-I", "-X", "utf8", str(script)],
                capture_output=True, encoding="utf-8", errors="replace", input=input_data, timeout=timeout,
                cwd=directory
            )
            return {"returncode": result.returncode, "stdout": result.stdout[-4000:],
                    "stderr": result.stderr[-2000:], "timed_out": False}
        except subprocess.TimeoutExpired:
            return {"returncode": None, "stdout": "", "stderr": "Превышено время выполнения.",
                    "timed_out": True}
