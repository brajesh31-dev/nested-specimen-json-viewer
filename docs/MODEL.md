# Model contract

inspect(source) uses standard JSON.parse then bounded DFS. Each decoded node records path, parent, key, depth, type and literal label. Container labels count immediate entries; scalar labels are JSON.stringify output. Root depth zero, array index decimal, object keys exact. Encode tilde then slash. Return no partial tree on syntax, nonfinite, depth or node rejection. lookup compares exact generated paths only, including empty root and empty-name tokens.
