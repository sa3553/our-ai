import json
import sys

text = sys.argv[1]
out = sys.argv[2]

scenes = [
 {"scene":1,"prompt":f"{text} anime classroom illustration"},
 {"scene":2,"prompt":f"{text} anime visual explanation"},
 {"scene":3,"prompt":f"{text} anime example scene"},
 {"scene":4,"prompt":f"{text} anime summary scene"}
]

with open(out,"w") as f:
 json.dump(scenes,f,indent=2)

print("SCENES CREATED")
