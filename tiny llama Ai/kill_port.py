"""
Kill process on port 8000
"""
import subprocess
import sys

def kill_port_8000():
    """Kill any process using port 8000"""
    try:
        # Find process using port 8000
        result = subprocess.run(['netstat', '-ano'], capture_output=True, text=True)
        lines = result.stdout.split('\n')
        
        for line in lines:
            if ':8000' in line and 'LISTENING' in line:
                parts = line.split()
                if len(parts) > 4:
                    pid = parts[-1]
                    print(f"Killing process {pid} on port 8000")
                    subprocess.run(['taskkill', '/F', '/PID', pid], capture_output=True)
                    print("Process killed successfully")
                    return True
        
        print("No process found on port 8000")
        return True
        
    except Exception as e:
        print(f"Error: {e}")
        return False

if __name__ == "__main__":
    kill_port_8000()