from pathlib import Path
import sys

from PIL import Image


def main() -> int:
    if len(sys.argv) != 4:
        print("Usage: frames-to-gif.py <frame_dir> <output_gif> <duration_ms>")
        return 2

    frame_dir = Path(sys.argv[1])
    output_gif = Path(sys.argv[2])
    duration_ms = int(sys.argv[3])

    frame_paths = sorted(frame_dir.glob("frame-*.png"))
    if not frame_paths:
        raise RuntimeError(f"No frames found in {frame_dir}")

    frames = []
    for frame_path in frame_paths:
        frame = Image.open(frame_path).convert("RGB").quantize(
            colors=96,
            method=Image.MEDIANCUT,
            dither=Image.NONE,
        )
        frames.append(frame)

    output_gif.parent.mkdir(parents=True, exist_ok=True)
    frames[0].save(
        output_gif,
        save_all=True,
        append_images=frames[1:],
        duration=duration_ms,
        loop=0,
        optimize=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
