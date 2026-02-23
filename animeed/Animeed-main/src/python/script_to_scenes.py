import json

def build_scenes(text):

    # VERY IMPORTANT: real educational structure

    scenes=[]

    scenes.append({
        "narration": f"Let us understand the concept of {text}.",
        "visual": f"classroom anime teacher explaining {text} on board",
        "duration":5
    })

    scenes.append({
        "narration": f"{text} works because objects attract each other.",
        "visual": f"anime earth pulling falling apple gravity diagram",
        "duration":5
    })

    scenes.append({
        "narration": "This force keeps planets in orbit.",
        "visual": "anime solar system orbit physics educational diagram",
        "duration":5
    })

    return scenes


if __name__=="__main__":
    import sys
    text=sys.argv[1]
    scenes=build_scenes(text)

    with open("anime_temp/scenes.json","w") as f:
        json.dump(scenes,f,indent=2)
